---
name: fullstack-qa-verifier
description: Dùng trước khi báo cáo hoàn thành bất kỳ tính năng lớn, trang mới hoặc sửa lỗi nào của LinguaFlow. Kiểm tra cú pháp, test Node, lỗi console, luồng End-to-End bằng Playwright ở 375 px và 1440 px, tự sửa lỗi rồi báo cáo kết quả thật.
---

# Full-stack QA Verifier — kiểm thử trước khi bàn giao

Nguyên tắc: **chỉ báo những gì đã thực sự chạy**. Bước nào không chạy được (thiếu Node, thiếu Playwright, không mở được trình duyệt) phải ghi rõ “chưa kiểm tra” và lý do.

## 1. Kiểm tra tĩnh

1. Cú pháp từng file JS đã sửa: `node --check js/<duong-dan>.js` (ES module trong repo dùng `"type": "module"`).
2. JSON hợp lệ: `node -e "JSON.parse(require('fs').readFileSync('assets/data/db.json','utf8'))"` (và `db.json` gốc nếu sửa).
3. Rà kiểu dữ liệu: tham số hàm domain, giá trị `null/undefined`, ngày ISO, số dạng chuỗi; kiểm tra import/export khớp tên.
4. Rà bảo mật nhanh: không `innerHTML` với chuỗi người dùng chưa escape, không nối chuỗi SQL, không lộ khóa API.

## 2. Test tự động

```powershell
npm test
```

Chạy `node --test tests/*.test.mjs`. Ghi số test đạt/tổng (hiện khoảng 192). Thêm test mới cho logic domain vừa sửa trong `tests/`.

## 3. Kiểm tra trình duyệt (Playwright)

1. Khởi động server ở nền: `npm start` → http://127.0.0.1:5179 (hoặc `python -m http.server 5179 --bind 127.0.0.1` cho bản tĩnh). Không mở bằng `file://`.
2. Công cụ theo thứ tự ưu tiên: Playwright MCP (`browser_navigate`, `browser_resize`, `browser_snapshot`, `browser_click`, `browser_type`, `browser_console_messages`, `browser_take_screenshot`) → trình duyệt tích hợp Claude → script trong `tests/browser/*.cjs` (`node tests/browser/study-pages.cjs`).
3. Với mỗi trang bị ảnh hưởng, ở **375×812** và **1440×900**:
   - Không có `pageerror` / lỗi console mức error; không request 4xx/5xx ngoài dự kiến.
   - Không tràn ngang: `document.documentElement.scrollWidth <= window.innerWidth`.
   - Chụp ảnh lưu `output/qa/<ngay>/<trang>-<viewport>.png`.
4. Luồng End-to-End theo vai trò (dùng tài khoản demo trong seed):
   - **Khách**: trang chủ → xem trước → đăng ký (validate lỗi trống/sai email).
   - **Sinh viên**: đăng nhập → dashboard → lật flashcard + đánh giá 1–4 → dictation gửi câu → quiz nộp đủ câu → luyện viết nhận phản hồi, Chấp nhận/Sửa/Bỏ → tải lại trang vẫn còn dữ liệu.
   - **Giảng viên**: tạo bộ từ/bài nghe → giao bài → chấm bài nộp.
   - **Admin**: quản lý người dùng, cấu hình.
5. Thử trạng thái: Loading, Empty (xóa dữ liệu demo hoặc lọc rỗng), Error (`failNext` trong Mock API hoặc ngắt server), disabled khi đang gửi, quay lại bằng bàn phím (Tab/Enter/Space).

## 4. Tự sửa lỗi

- Mỗi lỗi: tái hiện → tìm nguyên nhân gốc → sửa nhỏ nhất → chạy lại đúng bước đã phát hiện lỗi + `npm test`.
- Không che lỗi bằng `try/catch` rỗng, không xóa test đang fail, không đổi khóa dữ liệu/ID seed.
- Lặp tối đa 3 vòng cho một lỗi; nếu chưa xong, báo rõ lỗi còn lại, cách tái hiện và đề xuất.

## 5. Báo cáo bàn giao

Mẫu ngắn:

```
Kiểm thử: node --check (n file) đạt · npm test x/y · Playwright 375/1440 trên các trang: ...
Luồng đã thử: ...
Lỗi đã sửa: ...
Chưa kiểm tra: (thiết bị thật, âm thanh, microphone, ...)
```

Ghi kết quả vào `docs/prompts-log.md` (mục “Kiểm chứng”) và `docs/ai-usage-report.md` theo `AGENTS.md`. Dừng server đã khởi động sau khi xong.
