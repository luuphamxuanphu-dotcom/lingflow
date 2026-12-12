# API của server.js (chế độ máy chủ) — cập nhật 12/12/2026

Chạy: `npm start` → http://127.0.0.1:5179. Dữ liệu SQLite ở `local-data/shared.sqlite` (đổi bằng `VIDEO_DATA_DIR`). GitHub Pages chỉ là web tĩnh: các API dưới đây **không** có trên bản Pages.

## Khởi tạo tài khoản quản trị đầu tiên

```powershell
$env:LF_ADMIN_EMAIL="admin@truong.edu.vn"; $env:LF_ADMIN_PASSWORD="<ít nhất 10 ký tự>"; npm run create-admin
```

Thêm `$env:LF_ROLE="teacher"` để tạo giảng viên. Mật khẩu không nằm trong mã; được băm `scrypt` + salt. Sau đó admin tạo tiếp tài khoản ở màn **Người dùng**.

## Quy tắc chung

- Xác thực bằng cookie `lf_session` (HttpOnly, SameSite=Lax, `Secure` khi `COOKIE_SECURE=1`), phiên 8 giờ, server chỉ lưu SHA-256 của token.
- Vai trò và chủ sở hữu luôn lấy từ phiên server; `userId`/`role` client gửi lên bị bỏ qua hoặc so khớp.
- POST phải là `application/json` (415); `Origin` khác host bị chặn (403); thân tối đa 1 MB (413).
- Lỗi trả `{ "error": "..." }`: 400 dữ liệu sai · 401 chưa đăng nhập/sai mật khẩu · 403 không đủ quyền/tài khoản bị khóa · 404 · 409 xung đột · 415 · 429 quá nhiều lần thử (25 lần/10 phút/IP) · 500.

## Endpoint

| Method | Path | Vai trò | Request | Response / ghi chú |
|---|---|---|---|---|
| GET | `/api/health` | — | | `{ok, service, version}` |
| GET | `/api/auth/session` | — | | `{user}` hoặc `{user:null}` |
| POST | `/api/auth/register` | — | `{name, email, password, level?}` | Luôn tạo `student`; 409 email trùng |
| POST | `/api/auth/login` | — | `{email, password}` | Đặt cookie; 403 nếu tài khoản `disabled`/`archived` |
| POST | `/api/auth/logout` | — | `{}` | Xóa phiên |
| GET | `/api/admin/users` | admin | | `{users:[{id,name,email,role,level,status}]}` |
| POST | `/api/admin/users` | admin | Tạo: `{name,email,password,role,level,status?}` · Sửa: `{id, name?, email?, role?, level?, status?}` | `{user, users}`. 409: tự khóa/tự hạ quyền, còn 1 admin, đổi vai trò khi đã có bài giao/bài nộp/học liệu, email trùng. Đổi vai trò hoặc khóa → hủy mọi phiên của tài khoản đó |
| GET | `/api/admin/audit?limit=100` | admin | | `{entries:[{at, actorId, action, targetId, detail}]}` |
| GET | `/api/coursework` | mọi vai trò | | Ảnh chụp đã lọc: SV chỉ thấy bài giao của mình, bài nộp của mình, học liệu `active`; GV thấy bài giao/bài nộp mình phụ trách |
| POST | `/api/coursework` | mọi vai trò | `{operations:[{entity, values}]}` (≤ 30) | Một transaction. SV: `submissions`/`drafts` của chính mình (tìm theo assignmentId, bỏ qua `id`), khóa khi quá hạn và `allowLate=false` hoặc đã chấm. GV: học liệu mình sở hữu, bài giao của mình, chấm bài của bài giao mình (điểm 0–10, nhận xét ≥ 10 ký tự). Gửi `updatedAt` cũ → 403 "Dữ liệu đã thay đổi" |
| GET | `/api/library` | mọi vai trò | | Kho kênh video đã duyệt |
| GET/POST | `/api/sources`, `/api/sources/import`, `/api/sources/edit`, `/api/youtube/channel` | teacher, admin | | Quản lý nguồn kênh (cần Python 3 cho đọc kênh) |
| POST | `/api/video/sync` · DELETE `/api/video/library/:id?userId=` | student | | `userId` phải trùng phiên (403) |

## Lược đồ SQLite (PRAGMA user_version = 1)

- `accounts(id, email UNIQUE, name, role, level, salt, password_hash, status DEFAULT 'active')` — id bắt đầu 100001.
- `sessions(token_hash PK, user_id, expires)` + index `sessions_user`.
- `audit_log(id, at, actor_id, action, target_id, detail JSON)`.
- `catalog(id=1, data JSON)`, `coursework(id=1, data JSON)` — vẫn là blob JSON, ghi trong `BEGIN IMMEDIATE`; chưa tách bảng quan hệ.

Migration chỉ thêm cột/bảng, không xóa dữ liệu (có test mở CSDL cũ). Sao lưu: dừng server rồi chép `local-data/shared.sqlite`.

## Triển khai lên Render (gói Free)

`render.yaml` ở thư mục gốc là Blueprint: Node 24, `npm start`, `HOST=0.0.0.0`, cookie `Secure`, `TRUST_PROXY=1` (giới hạn đăng nhập theo IP thật). Khi tạo Blueprint, điền `LF_ADMIN_EMAIL` và `LF_ADMIN_PASSWORD` (≥ 10 ký tự): server tự tạo admin này lúc khởi động nếu chưa có admin.

Giới hạn gói Free: ngủ sau 15 phút không truy cập (lần mở đầu chờ khoảng 1 phút); ổ đĩa tạm nên CSDL SQLite (tài khoản ngoài admin, bài giao, bài nộp) **mất** khi deploy lại, khởi động lại hoặc ngủ. Muốn giữ dữ liệu: gói trả phí có Persistent Disk (bỏ chú thích `disk`, đặt `VIDEO_DATA_DIR=/var/data`), hoặc chuyển dữ liệu sang CSDL ngoài (chưa làm). Đọc kênh YouTube cần Python 3, có thể không có trên Render.
