# LinguaFlow — bộ nhớ dự án cho Claude

@AGENTS.md

> `AGENTS.md` (nhập ở trên) là quy tắc gốc của nhóm: trả lời tiếng Việt, **ghi mọi prompt vào `docs/prompts-log.md`** và tóm tắt vào `docs/ai-usage-report.md`, không tự commit/push/publish, không bịa minh chứng. File này bổ sung bản đồ mã và quy ước kỹ thuật; khi hai file khác nhau, `AGENTS.md` thắng.

## 1. Tổng quan

LinguaFlow là nguyên mẫu web đa trang hỗ trợ dạy/học tiếng Anh bậc đại học — bài tập lớn **CSE122 BTL-07**, nhóm *AI Gánh Còng Lưng*. Bốn vai trò: **khách, sinh viên, giảng viên, admin** (16 màn cốt lõi: 3/5/5/3 + màn chung).

Tính năng trọng tâm:

| Tính năng | Mã chính |
|---|---|
| Flashcard lặp lại ngắt quãng (SRS) | `js/learning/flashcards.js`, `js/domain/srs.js` (giống SM-2, **không phải SM-2 chuẩn**) |
| Listening Dictation + transcript | `js/learning/listening.js`, `js/components/player.js`, `js/domain/subtitles.js` |
| AI Writing Feedback (mô phỏng) | `assets/member-experience/js/views/writing.js`, `js/domain/ai-mock.js`, `js/components/ai-panel.js` |
| Quiz giải thích ngay | `js/learning/quiz.js`, `js/domain/assessment.js` |
| Dashboard tiến độ/streak | `js/learning/dashboard.js`, `js/domain/analytics.js`, `js/learning/member-progress.js` |
| Học qua video | `js/learning/video*.js`, `js/domain/video*.js`, `server.js` |
| Giảng viên: giao bài, chấm | `js/teaching/` |

## 2. Kiến trúc thật của repo

Không có framework/bundler/dependency npm lúc chạy. Học phần yêu cầu cấu trúc phẳng ở thư mục gốc, vì vậy **không tạo `frontend/`, `database/` riêng**; ba lớp được ánh xạ như sau:

| Lớp logic | Thư mục thật | Ghi chú |
|---|---|---|
| Frontend | `index.html`, `404.html`, `pages/*.html` (24 trang), `css/`, `js/`, `assets/` | Router theo `data-page` + `data-role` trong `js/main.js` |
| Dữ liệu (Mock API) | `js/api.js` + LocalStorage `linguaflow.db.v1`; seed `assets/data/db.json` (bản sao giống hệt ở `db.json` gốc) | 10 thực thể: users, topics, vocabSets, flashcards, listeningLessons, quizzes, quizResults, assignments, submissions, progressLogs |
| Backend tùy chọn | `server.js` (cổng 5179), `backend/shared.js`, `backend/coursework.js` (`node:sqlite`), `js/services/*-backend.js` | Video, kênh YouTube, đồng bộ coursework; website vẫn chạy được không cần server |

Bản đồ `js/`:

```
js/
├─ main.js          # khởi động, router trang/vai trò
├─ api.js           # Mock API — view KHÔNG ghi LocalStorage trực tiếp
├─ ui.js            # toast, modal, helper DOM
├─ components/      # UI tái dùng (player, charts, popover, motion…)
├─ domain/          # nghiệp vụ thuần, không DOM → test bằng node:test
├─ learning/        # màn học của sinh viên
├─ teaching/        # màn giảng viên
├─ modules/         # khung theo vai trò: guest, student, teacher, admin, shared-views
└─ services/        # client gọi server.js
```

Thư mục khác: `tests/` (`*.test.mjs` cho `node:test`, `tests/browser/*.cjs` cho Playwright), `design/` (wireframe/mockup/spec), `docs/` (báo cáo, log, mốc), `scripts/` (build/kiểm tra), `output/` và `dist/` (sản phẩm sinh ra, không sửa tay).

### Khoảng trống so với mốc học phần

- **Mốc 2 (20/12/2026)** cần `css/responsive.css` — đã tạo ngày 12/12/2026 cho Design System v2 (`css/design-system.css`), mới link ở `index.html` và `pages/guest-lessons.html`. Media query của các màn khác vẫn nằm rải trong `css/style.css`, `css/linguaflow-ui.css`; nhóm có thể dần chuyển vào.
- **Mốc 3 (03/01/2027)** cần `db.json`, `js/api.js`, `js/main.js`, `js/modules/` — đã có; giữ `db.json` gốc đồng bộ với `assets/data/db.json`.
- Dark mode dùng class `body.dark` (xem `bindTheme()` trong `js/main.js`). Design System v2: `docs/design/design-system-v2.md`.

## 3. Chạy và kiểm thử

Node.js LTS 26.15.0 đã cài bằng winget ngày 12/12/2026 (mở terminal mới để PATH nhận). Cần Node ≥ 22.5 cho `node:sqlite`:

```powershell
npm start        # http://127.0.0.1:5179 — website + API video
npm test         # node --test tests/*.test.mjs
```

Bản tĩnh không cần Node: `python -m http.server 5179 --bind 127.0.0.1`. Không mở HTML bằng `file://`.

Playwright MCP được khai báo trong `.mcp.json` (`npx @playwright/mcp@latest`), cần Node để chạy.

## 4. Quy ước

- **Tên file/thư mục**: tiếng Anh hoặc tiếng Việt không dấu, kebab-case: `student-flashcard.html`, `video-word-card.js`. Trang: `pages/<vai-tro>-<chuc-nang>.html`.
- **JS**: ES module, `const`/`let`, hàm `camelCase`, hằng `UPPER_SNAKE`; nghiệp vụ thuần ở `js/domain/`, DOM ở `learning/`, `teaching/`, `components/`. Chuỗi người dùng vào DOM bằng `textContent` hoặc escape.
- **CSS**: dùng biến trong `css/linguaflow-tokens.css`; class kebab-case theo khối; mobile-first; tôn trọng `prefers-reduced-motion`.
- **Dữ liệu**: không đổi khóa `linguaflow.db.v1`, `schemaVersion`, ID seed, route 16 màn hoặc cấu trúc `submissions`/`assignments`/`progressLogs` khi chưa có migration trong `migrate()` và test.
- **Git** (theo `AGENTS.md`): nhánh `main`/`dev`/`feature/...`; commit `feat:`, `fix:`, `style:`, `refactor:`, `docs:`; chỉ commit/push khi được giao.

## 5. Quy tắc làm việc của Claude

1. Trước thay đổi lớn (nhiều file, đổi dữ liệu, thêm trang/module): **giải thích ngắn kiến trúc và kế hoạch** (file nào, dữ liệu nào, rủi ro) rồi mới code.
2. Code sạch, dễ bảo trì, đủ ngắn để sinh viên giải thích trong 5–10 phút; comment tiếng Việt cho logic khó.
3. Đi kèm kiểm thử: test `node:test` cho logic domain; kiểm tra trình duyệt cho giao diện. Không tự nhận đã test nếu chưa chạy.
4. Hỏi trước khi cài package, chạy lệnh cần quyền quản trị, xóa dữ liệu hoặc thao tác ra bên ngoài (push, publish, gửi tin).
5. **Tự kích hoạt skill** trong `.claude/skills/` khi gặp tác vụ tương ứng:

| Tác vụ | Skill |
|---|---|
| Người dùng gửi URL/ảnh chụp để tham khảo hoặc clone giao diện | `web-cloner` |
| Xây dựng/nâng cấp giao diện LinguaFlow | `frontend-edtech-ui` |
| Database, API, xác thực, SRS, tích hợp AI | `backend-architect` |
| Trước khi báo hoàn thành tính năng lớn | `fullstack-qa-verifier` |

6. Kết thúc mỗi yêu cầu: ghi mục mới vào `docs/prompts-log.md`, tóm tắt vào `docs/ai-usage-report.md`, dẫn link mục log mới nhất.
