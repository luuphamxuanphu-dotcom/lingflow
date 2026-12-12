---
name: frontend-edtech-ui
description: Dùng khi xây dựng, nâng cấp hoặc rà soát giao diện LinguaFlow (trang trong pages/, CSS, component JS, flashcard, dictation, quiz, luyện viết AI, dashboard). Áp dụng phong cách EdTech tối giản, Light/Dark mode, micro-interaction và đủ trạng thái Loading/Empty/Error/Success.
---

# Frontend EdTech UI — chuẩn giao diện học tập LinguaFlow

## 0. Bối cảnh bắt buộc

- Stack: HTML5 ngữ nghĩa, CSS thuần (custom properties), JavaScript ES module; **không framework, không bundler**. Mọi đoạn mã phải để sinh viên giải thích được trong 5–10 phút.
- Đọc trước: `CLAUDE.md`, `css/linguaflow-tokens.css`, `css/linguaflow-ui.css`, `js/ui.js`, `js/main.js` và module của màn đang sửa.
- Giao diện chỉ lấy/ghi dữ liệu qua `js/api.js` (Mock API). Không gọi `localStorage` trực tiếp trong view.
- Giữ nguyên route 16 màn, `data-page`/`data-role`, khóa `linguaflow.db.v1` và ID seed.

## 1. Thẩm mỹ EdTech Modern

- Tối giản, một mục tiêu chính mỗi màn; nội dung học ở trung tâm, điều hướng phụ thu gọn. Tham khảo tinh thần Duolingo (phản hồi vui, tiến độ rõ), Notion (chữ dễ đọc, khoảng trắng), Linear (mật độ gọn, chuyển động tinh tế) — không sao chép thương hiệu.
- Dùng token có sẵn: nền kem `--bg`, chữ `--ink`, chủ đạo xanh ngọc `--primary`, nhấn `--accent`/`--sun`/`--violet`; font `--font-ui` cho giao diện, `--font-display` cho tiêu đề.
- Thang khoảng cách bội số 4/8 px; thân chữ 16 px, line-height 1.5–1.7; tương phản WCAG AA (4.5:1 cho chữ thường).

### Light & Dark mode

Repo đã có dark mode bằng class `body.dark` (lưu ở `localStorage["linguaflow.theme"]`, xử lý trong `bindTheme()` của `js/main.js`; token tối ở `css/linguaflow-tokens.css`). Khi thêm token mới, khai báo cả bản tối trong `body.dark` như `css/design-system.css`. Nếu sau này muốn tự theo hệ điều hành, có thể bổ sung:

```css
/* css/linguaflow-tokens.css */
:root[data-theme="dark"] { --bg:#0f1a16; --bg-elev:#15231e; --card:#18271f; --ink:#e9f2ed; --muted:#9fb2a7; --line:#27382f; }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { /* cùng giá trị như trên */ } }
```

Lưu lựa chọn người dùng qua `api.js` (tùy chọn cá nhân), đặt `data-theme` trên `<html>` trước khi render để tránh nháy màu. Kiểm tra lại ảnh, bóng đổ và màu trạng thái ở cả hai chế độ.

## 2. Micro-interaction cho tính năng cốt lõi

| Tính năng | Tương tác chuẩn | Ghi chú kỹ thuật |
|---|---|---|
| Flashcard SRS | Lật thẻ 3D (`transform: rotateY(180deg)`, `perspective`, `backface-visibility: hidden`), 4 nút Again/Hard/Good/Easy | Phím Space lật, 1–4 đánh giá; `aria-live` báo mặt thẻ; lịch ôn tính ở `js/domain/srs.js` |
| Listening Dictation | Thanh tiến trình audio, sóng âm đơn giản (CSS bars hoặc `<canvas>`), so khớp từng từ đúng/sai/thiếu | Dùng player hiện có `js/components/player.js`; không tự phát âm thanh khi chưa có thao tác người dùng |
| AI Writing Feedback | Gạch chân lỗi theo loại (ngữ pháp/từ vựng/chính tả) bằng `<mark data-type>`, popover giải thích, nút Chấp nhận/Sửa/Bỏ | Luồng AI theo `AGENTS.md`: Input → Validation → Processing → Result → Explanation → Accept/Edit/Reject → Save; không tự lưu gợi ý chưa chấp nhận |
| Quiz | Phản hồi ngay sau mỗi câu, giải thích ngắn | Khóa nút khi đang nộp (`disabled` + `aria-busy`) |
| Dashboard | Vòng/thanh tiến độ, streak, thẻ đến hạn | Số liệu lấy từ `progressLogs`, không bịa |

Mọi chuyển động 150–300 ms, `ease-out`; tắt hoặc rút gọn trong `@media (prefers-reduced-motion: reduce)` (tham khảo `js/components/learning-motion.js`).

## 3. Tổ chức component

- **UI components** (tái dùng, không biết nghiệp vụ): nút, card, badge, modal, toast, skeleton → `js/ui.js`, `js/components/`, class trong `css/linguaflow-ui.css`.
- **Layout components**: header, sidebar theo vai trò, khung trang → `js/modules/shared-views.js` và module vai trò (`guest.js`, `student.js`, `teacher.js`, `admin.js`).
- **Feature modules**: logic màn học → `js/learning/`, `js/teaching/`; quy tắc nghiệp vụ thuần (không DOM) → `js/domain/` để test bằng `node:test`.
- Tên file kebab-case tiếng Anh; hàm `camelCase`; class CSS kebab-case, tiền tố theo khối (`.flashcard-face`, `.dictation-word`).
- Chèn chuỗi người dùng vào DOM bằng `textContent` hoặc hàm escape có sẵn, không ghép thẳng vào `innerHTML`.

## 4. Trạng thái bắt buộc

Mọi màn gọi dữ liệu phải có **Loading (skeleton) · Empty · Error · Success**, cộng trạng thái nghiệp vụ phù hợp (`disabled`, `pending`, `rejected`, `completed`, `archived`).

```js
// Mẫu dựng trạng thái — giải thích: render khung xương trước, đổi nội dung theo kết quả API.
async function renderList(container, load) {
  container.setAttribute("aria-busy", "true");
  container.innerHTML = '<div class="skeleton skeleton-card"></div>'.repeat(3);
  try {
    const items = await load();
    container.replaceChildren(items.length ? listView(items) : emptyView("Chưa có bộ từ nào", "Tạo bộ từ đầu tiên"));
  } catch (error) {
    container.replaceChildren(errorView(error.message, () => renderList(container, load))); // có nút Thử lại
  } finally {
    container.removeAttribute("aria-busy");
  }
}
```

- Empty: minh họa nhẹ + một hành động tiếp theo rõ ràng.
- Error: thông báo tiếng Việt dễ hiểu, nút Thử lại, không mất dữ liệu người dùng đã nhập.
- Đối chiếu `pages/state-gallery.html` và `design/state-coverage.md` khi thêm trạng thái mới.

## 5. Responsive & truy cập

- Kiểm tra 320, 375, 768, 1024, 1440 px; không tràn ngang; bảng dài chuyển thành card trên mobile.
- Media query đặt trong `css/responsive.css` (yêu cầu Mốc 2; tạo file nếu chưa có và link sau `style.css`).
- Bàn phím đi được hết luồng, có `skip link`, nhãn form, `alt` ảnh, `lang="en"` cho đoạn tiếng Anh để đọc đúng.

## 6. Hoàn thành

Chạy skill `fullstack-qa-verifier`, rồi ghi `docs/prompts-log.md` + `docs/ai-usage-report.md`.
