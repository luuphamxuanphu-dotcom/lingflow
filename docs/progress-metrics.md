# Số liệu tiến độ: một nguồn sự thật (12/12/2026)

## Hiện tượng đã kiểm chứng

Trên bản local (máy chủ tĩnh, tài khoản demo Nguyễn Hoà Đông), trước khi sửa: Tổng quan hiển thị 210 XP / 6 ngày / 2 từ, còn khu tự học (`student-personal-learning.html`) hiển thị 1.320 XP / 12 ngày / 126 từ.

**Nguyên nhân (đọc mã):** `assets/member-experience/js/core.js` → `seedProgress()` tạo hồ sơ mới với số mẫu cố định (`xp: 1320`, `streak: 12`, `words: 126`, `accuracy: 82`, `coins: 240`, biểu đồ tuần `[45,60,0,70,35,80,22]`). Khu tự học tự cộng dồn trên số mẫu đó, còn Tổng quan tính từ `progressLogs`/`cardReviews`/`quizResults` trong `linguaflow.db.v1`. Thẻ "Độ chính xác" (82%), sparkline, "+12 tuần này" và điểm bản đồ kỹ năng là số cố định, không bao giờ cập nhật.

## Định nghĩa thống nhất

| Đại lượng | Nguồn | Cách tính (`js/domain/analytics.js` → `learnerMetrics`) |
|---|---|---|
| XP | `linguaflow.db.v1` | 10 × thẻ đã nhớ + 25 × quiz đã nộp + 15 × ngày trong chuỗi + XP ghi trên lượt luyện khu tự học (tối đa 200/lượt) |
| Chuỗi ngày | `progressLogs.date` | Số ngày liên tiếp có hoạt động, tính đến hôm nay hoặc hôm qua, theo giờ máy người dùng |
| Kỷ lục chuỗi | `progressLogs.date` | Chuỗi dài nhất (`longestStreak`) |
| Thẻ từ đã nhớ | `cardReviews` + `learnedCardIds` | Thẻ có trạng thái "remembered" mới nhất |
| Điểm quiz trung bình | `quizResults.score` (thang 10) | × 10 ra %; chưa có quiz → "Chưa đủ dữ liệu" |
| Cấp | XP | 250 XP/cấp ở cả hai khu |

Xu thưởng, nhiệm vụ, nháp viết vẫn nằm riêng trong `linguaflow.member.v1:<userId>` (khu tự học).

## Luồng dữ liệu

1. Khu tự học hoàn thành hoạt động → `emitCompleted(kind, xp)` phát `linguaflow:member-completed` kèm `eventId` (UUID).
2. `js/learning/member-progress.js` ghi một `progressLogs` (`source: "member-practice"`, `xp`, `eventId`); `eventId` trùng thì bỏ qua (chống ghi trùng khi phát lại/hai tab).
3. Cầu nối tính `learnerMetrics` và phát `linguaflow:official-metrics`; `LF.store.syncOfficial()` ghi đè XP/chuỗi/số từ/độ chính xác, vẽ lại các màn chỉ-đọc (tổng quan, hồ sơ, phần thưởng, lộ trình) nếu người dùng không đang nhập liệu.
4. Tab khác ghi `linguaflow.db.v1` → sự kiện `storage` → đọc lại (không ghi) và đồng bộ.

## Migration hồ sơ cũ (metricsVersion 1 → 2)

Khi mở khu tự học, hồ sơ chưa có `metricsVersion: 2` được: sao lưu nguyên trạng vào `linguaflow.member.v1:<id>.backup-v1`; trừ đúng phần mẫu (XP 1.320, xu 240, 8 bài, 126 từ, …), giữ phần tăng thêm thật; đặt lại biểu đồ tuần (không tách được mẫu khỏi số thật). Khôi phục thủ công: chép giá trị khóa `.backup-v1` về khóa gốc trong DevTools.

## Bảng ưu tiên (cập nhật 12/12/2026)

| Mức | Hạng mục | Trạng thái | Tiêu chí nghiệm thu |
|---|---|---|---|
| P0 | Số liệu hồ sơ/tổng quan khớp nhau, có nguồn | **Đã làm, đã kiểm tra trình duyệt** | Hai khu cùng XP/chuỗi/số từ cho 2 sinh viên; sau một lượt luyện cả hai cùng tăng |
| P0 | Bỏ số liệu giả trên dashboard khu tự học | **Đã làm** | Không còn 82%, sparkline, "+12 tuần này"; bảng xếp hạng ghi "Dữ liệu demo" |
| P0 | Chạy `npm test` | **Đã chạy** 12/12/2026 với Node 26.15.0: 201/201 đạt | Giữ xanh sau mỗi thay đổi |
| P0 | Hai shell (khu tự học vs hệ chính) | Chưa làm | Một topbar/điều hướng chung theo vai trò |
| P1 | Server là nguồn xác thực (session, hash mật khẩu, quyền) cho giao → nộp → chấm | Chưa làm; `backend/shared.js` có account/session nhưng chưa kiểm toán | Test HTTP 2 sinh viên + giảng viên + admin, truy cập trái quyền bị 403 |
| P1 | Dữ liệu seed `db.json` vẫn có progressLogs demo (Tổng quan 210 XP ngay lần đầu) | Chưa làm | Gắn nhãn hoặc tách seed demo khỏi học thật |
| P2 | Thay `css/ds-bridge.css` bằng token trong cấu trúc thật | Chưa làm | Xóa dần quy tắc override, không đổi giao diện |
| P2 | AI provider thật qua proxy backend | Chưa làm | Chế độ mô phỏng có nhãn vẫn chạy khi không có khóa |

## Kiểm toán backend (12/12/2026, Node 26.15.0)

Đã có và đã thử qua HTTP (`server.js`, dữ liệu tạm `VIDEO_DATA_DIR`): mật khẩu băm `scrypt` + salt; token phiên ngẫu nhiên 32 byte, lưu dạng SHA-256, hết hạn 8 giờ; cookie `HttpOnly; SameSite=Lax` (`Secure` khi `COOKIE_SECURE=1`); POST bắt buộc JSON (415), chặn Origin khác host (403); giới hạn 25 lần/10 phút cho đăng nhập/đăng ký (429); đăng ký luôn tạo vai trò `student` dù client gửi `role: "admin"`; `/api/coursework` lọc theo vai trò; khu tự học trả 302 khi chưa đăng nhập sinh viên.

Lỗi tìm thấy và đã sửa:

| Lỗi | File | Cách sửa | Test |
|---|---|---|---|
| Sinh viên gửi `id` bài nộp của bạn khác là ghi đè được bài đó | `backend/coursework.js` | Sinh viên chỉ tìm bài theo (studentId, assignmentId), bỏ qua `id` | `tests/coursework-permissions.test.mjs` |
| Giảng viên chuyển thẻ của GV khác sang bộ của mình (kiểm tra chủ theo bộ đích) | `backend/coursework.js` | Chủ thẻ = chủ bộ hiện tại `old.setId` | như trên |
| Trên Windows, `npm start` trả 404 cho mọi tệp trong `pages/`, `css/`, `js/` (đường dẫn `\`) | `server.js` | Chuẩn hóa đường dẫn về `/` | curl: các trang trả 200, `server.js`/`backend/`/`local-data/` vẫn 404 |
| Test kho dùng chung lỗi EBUSY trên Windows vì không đóng SQLite | `backend/shared.js`, `tests/shared-backend.test.mjs` | Thêm `close()` | `npm test` |

Đã bổ sung sau đó (Prompt 119): API quản trị tài khoản, trạng thái tài khoản, nhật ký, script `npm run create-admin`, xem `docs/api-contract.md`.

Còn thiếu (P1): `coursework` lưu cả kho trong một blob JSON (có `BEGIN IMMEDIATE` nhưng chưa có bảng quan hệ/migration); chưa có lớp/nhóm, chính sách nộp muộn chỉ là `allowLate` true/false; frontend mặc định vẫn dùng Mock API LocalStorage (chọn tài khoản demo không phải xác thực); chưa có lịch sử sửa điểm; `progressLogs` khu tự học chưa đồng bộ lên server.
