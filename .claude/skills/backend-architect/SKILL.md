---
name: backend-architect
description: Dùng khi thiết kế cơ sở dữ liệu, viết hoặc sửa API (Mock API js/api.js, db.json, server.js, backend/), xử lý xác thực/phân quyền, lịch ôn SRS hoặc tích hợp AI (AI Writing Feedback) cho LinguaFlow.
---

# Backend Architect — dữ liệu, API và lớp AI của LinguaFlow

## 0. Hiện trạng phải tôn trọng

| Lớp | Hiện có | Ghi chú |
|---|---|---|
| Mock API (chính, theo học phần) | `js/api.js` + LocalStorage khóa `linguaflow.db.v1`, seed `assets/data/db.json` (bản sao ở `db.json` gốc) | Mốc 3 chấm `db.json`, `js/api.js`, `js/main.js`, `js/modules/` |
| Server Node tùy chọn | `server.js` (cổng 5179) + `backend/shared.js`, `backend/coursework.js` dùng `node:sqlite` (`DatabaseSync`), mật khẩu băm `scrypt` | Cần Node ≥ 22.5 cho `node:sqlite` |
| SRS | `js/domain/srs.js` — bộ lập lịch **giống SM-2 nhưng không phải SM-2 chuẩn** (ease, intervalDays, repetitions, lapses, nextReviewAt) | Không ghi là “SM-2 chuẩn” trong báo cáo |

10 thực thể bắt buộc của học phần: `users, topics, vocabSets, flashcards, listeningLessons, quizzes, quizResults, assignments, submissions, progressLogs`. Không đổi tên, `schemaVersion` hay ID seed khi chưa có migration trong `migrate()` của `js/api.js` và test tương ứng.

## 1. Schema chuẩn hóa

Bảng dưới là **lược đồ SQL đích** (SQLite qua `node:sqlite`, sau này có thể đổi sang PostgreSQL) và ánh xạ sang thực thể Mock API hiện có.

| Bảng SQL | Ánh xạ Mock API | Cột chính |
|---|---|---|
| `users` | `users` | `id PK, email UNIQUE, password_hash, role CHECK(role IN ('guest','student','teacher','admin')), display_name, status, created_at` |
| `decks` | `vocabSets` (+ `topics`) | `id PK, owner_id FK users, topic_id, title, level CHECK(level IN ('A1','A2','B1','B2','C1','C2')), visibility, status, created_at` |
| `flashcards` | `flashcards` | `id PK, deck_id FK decks ON DELETE CASCADE, term, ipa, part_of_speech, meaning_vi, example_en, audio_url` |
| `user_card_progress` | `cardReviews`/`reviewPlans` | `user_id FK, card_id FK, ease_factor REAL DEFAULT 2.5, interval_days REAL DEFAULT 0, repetitions INT DEFAULT 0, lapses INT DEFAULT 0, last_rating, next_review_at, updated_at, PRIMARY KEY(user_id, card_id)` + index `(user_id, next_review_at)` |
| `dictation_exercises` | `listeningLessons` | `id PK, lesson_id, audio_url, transcript_en, segments_json, level, duration_sec` |
| `dictation_attempts` | `progressLogs` | `id PK, user_id, exercise_id, answer_text, accuracy REAL, word_diff_json, created_at` |
| `writing_submissions` | `submissions` (+ `writingPractices`) | `id PK, user_id, assignment_id NULL, prompt, content, word_count, status CHECK(status IN ('draft','submitted','graded','rejected')), submitted_at` |
| `ai_feedback_logs` | (mới) | `id PK, submission_id FK, model, prompt_version, request_hash, response_json, overall_score, status CHECK(status IN ('pending','accepted','edited','rejected','error')), latency_ms, created_at` |

Quy tắc: khóa ngoại bật (`PRAGMA foreign_keys = ON`), thời gian lưu ISO 8601 UTC, điểm chính thức của giảng viên tách khỏi điểm AI tham khảo, mỗi migration có bản sao lưu và chạy lặp lại an toàn (`CREATE TABLE IF NOT EXISTS`).

## 2. Thiết kế API

### Định dạng thống nhất

```json
{ "ok": true,  "data": { }, "meta": { "page": 1, "total": 42 } }
{ "ok": false, "error": { "code": "VALIDATION_ERROR", "message": "Thiếu trường term", "fields": { "term": "required" } } }
```

| Mã | Khi nào |
|---|---|
| 200 | Đọc/sửa thành công |
| 201 | Tạo mới (trả bản ghi đã tạo) |
| 400 | Dữ liệu không hợp lệ |
| 401 | Chưa đăng nhập / phiên hết hạn |
| 403 | Sai vai trò hoặc không phải chủ sở hữu |
| 404 | Không tìm thấy |
| 409 | Trùng/xung đột phiên bản |
| 500 | Lỗi máy chủ (không lộ stack trace) |
| 502/503 | Nhà cung cấp ngoài (YouTube, AI) lỗi hoặc hết thời gian |

Endpoint mẫu: `GET /api/decks`, `POST /api/decks`, `GET /api/decks/:id/cards`, `GET /api/reviews/due`, `POST /api/reviews` (`{cardId, rating}` → trả lịch mới), `POST /api/dictation/:id/attempts`, `POST /api/writing`, `POST /api/writing/:id/feedback`, `PATCH /api/ai-feedback/:id` (`accepted|edited|rejected`).

Mock API trong `js/api.js` giữ cùng hình dạng dữ liệu để sau này thay bằng `fetch` mà không sửa view.

### Validate & bảo mật

- Validate ở **server** (và lặp lại ở client cho UX): kiểu, độ dài, enum, ID tồn tại; từ chối trường lạ.
- SQL: **chỉ dùng câu lệnh tham số** `db.prepare("SELECT * FROM decks WHERE id = ?").get(id)`; không nối chuỗi SQL.
- XSS: lưu văn bản thô, escape khi hiển thị; frontend dùng `textContent`; header `Content-Type: application/json; charset=utf-8`.
- Xác thực: session token ngẫu nhiên (`randomBytes`), lưu hash SHA-256, cookie `HttpOnly; SameSite=Lax`; mật khẩu `scrypt` + `timingSafeEqual` (đã có trong `backend/shared.js`).
- Phân quyền theo vai trò **và** chủ sở hữu; giới hạn kích thước body; khóa API AI chỉ đọc từ biến môi trường phía server (`.env` đã bị `.gitignore`).
- Mock API ở trình duyệt chỉ là mô phỏng, không phải cơ chế bảo mật — ghi rõ điều này trong báo cáo.

## 3. AI Integration Layer — AI Writing Feedback

Luồng bắt buộc (theo `AGENTS.md`): **Input → Validation → Processing → Result → Explanation → Accept/Edit/Reject → Save**.

1. **Validation**: rỗng, < 20 từ, > 800 từ, sai ngôn ngữ, lệch đề → trả 400 kèm hướng dẫn, không gọi AI.
2. **Processing**: gọi qua proxy server (không gọi trực tiếp từ trình duyệt), timeout 30 s, tối đa 1 lần thử lại; khi không có khóa API dùng `js/domain/ai-mock.js` và gắn nhãn “mô phỏng”.
3. **System prompt mẫu**:

```text
You are an English writing tutor for Vietnamese university students (CEFR A2–C1).
Evaluate the student's text against the task. Respond with JSON ONLY that matches the schema.
Be specific: quote the exact original span for every error. Do not invent errors.
If you are unsure, set "confidence" below 0.6 and say why in "notes".
Explanations: short English sentence + Vietnamese translation.
```

4. **Structured JSON bắt buộc** (validate bằng schema trước khi lưu; sai schema → `status: "error"`, hiển thị cách chấm thủ công):

```json
{
  "overall_score": 6.5,
  "scale": "IELTS-like 0-9 (tham khảo, không phải điểm chính thức)",
  "criteria": [
    { "name": "task_response", "score": 6, "comment_en": "...", "comment_vi": "..." },
    { "name": "coherence_cohesion", "score": 7, "comment_en": "...", "comment_vi": "..." },
    { "name": "lexical_resource", "score": 6, "comment_en": "...", "comment_vi": "..." },
    { "name": "grammar_accuracy", "score": 6.5, "comment_en": "...", "comment_vi": "..." }
  ],
  "errors": [
    { "start": 12, "end": 20, "original": "he go", "type": "grammar", "subtype": "subject_verb_agreement",
      "suggestion": "he goes", "explanation_en": "Third-person singular needs -s.", "explanation_vi": "Chủ ngữ ngôi thứ ba số ít cần thêm -s." }
  ],
  "rewrites": [ { "original": "...", "improved": "...", "why_en": "...", "why_vi": "..." } ],
  "confidence": 0.82,
  "notes": ""
}
```

5. Kiểm tra lại `start/end` khớp `original` trong văn bản gốc; lỗi không khớp bị loại.
6. Lưu `ai_feedback_logs` với `status: "pending"`; chỉ cập nhật khi người dùng **Chấp nhận/Sửa/Bỏ**. Không tự công bố điểm AI làm điểm chính thức.

## 4. Kiểm thử

- Domain/API: thêm test `node:test` trong `tests/*.test.mjs` (validate, quyền, SRS, parse JSON AI, lỗi nhà cung cấp). Chạy `npm test`.
- Server: thử từng mã lỗi bằng HTTP (400/401/403/404/500), hai tài khoản không đọc chéo dữ liệu.
- Sau đó chạy skill `fullstack-qa-verifier` và ghi log theo `AGENTS.md`.
