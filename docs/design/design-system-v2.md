# LinguaFlow Design System v2

Ngày soạn: 12/12/2026 (Prompt 114). Mã nguồn: `css/design-system.css` (token + component, tiền tố `ds-`), `css/responsive.css` (media query).
Áp dụng cho `index.html` (trang chủ khách) và `pages/guest-lessons.html` (thư viện bài học). Các màn khác chưa chuyển sang v2.

## Nguồn cảm hứng (chỉ bố cục/token, không sao chép logo, ảnh, văn bản)

| Trang | Điểm mạnh UI/UX quan sát được (12/12/2026) | Đưa vào LinguaFlow |
|---|---|---|
| studee.edu.vn | Landing đánh số section "(01)…(05)" kèm eyebrow; tiêu đề Be Vietnam Pro 800 ~46px; xanh dương #2963CC trên nền trắng/xanh nhạt #EAF0FF; nhấn lime #C6FF2E và cam #FF8A52; thang CEFR A1–C2 có "bạn ở đây"; khối FAQ; dải CTA cuối "Bài đầu tiên chỉ mất 4 phút" | Hero + dải số liệu, section đánh số, card tính năng nhiều màu nhạt, thang trình độ, FAQ, dải CTA nền navy + nút lime |
| venglish.org | Nền #F6F8FB, chữ navy #1E2D4C, card bo 14px bóng nhẹ; menu trái chia nhóm (Học miễn phí / Giáo viên); hero có ô tìm kiếm; ô "khu học"; lưới bộ bài 3 cột (ảnh, tiêu đề, mô tả, số bài); cột phụ phải (giấy nhớ, bảng xếp hạng); bóng cứng 4px "sticker" cho khối nổi bật | Thư viện bài học 3 cột: thanh kỹ năng, lưới thẻ bài, cột gợi ý; ô tìm kiếm; khu học dạng ô; bóng sticker |

Lưu ý: Studee mặc định chế độ tối khi mở; màu sáng đọc sau khi chuyển sang giao diện sáng. VEnglish hiện popup "test đầu vào" khi mở trang chủ.

## Token

| Nhóm | Token | Sáng | Tối |
|---|---|---|---|
| Nền | `--ds-bg` / `--ds-surface` | #F6F8FB / #FFFFFF | #0B1226 / #131C33 |
| Chữ | `--ds-ink` / `--ds-ink-2` / `--ds-muted` | #0B1B3F / #34406A / #5B6780 | #EEF2FF / #C9D2EE / #9BA7C6 |
| Thương hiệu | `--ds-primary` (giữ xanh ngọc LinguaFlow) | #0E9377 | #46C6A4 |
| Nhấn | `--ds-blue` `--ds-lime` `--ds-coral` `--ds-sun` `--ds-violet` | #2963CC #C6FF2E #FF8A52 #F2BD45 #6F63DD | giữ |
| Màu kỹ năng | Flashcards = mint, Dictation = blue, Quiz = sun, Writing = coral, Giảng viên = violet | `.ds-tone-*` đặt `--tone-bg`/`--tone-ink` | bản alpha |
| Bo góc | sm 10 · base 14 · lg 20 · xl 28 · pill 999 | | |
| Bóng | `--ds-shadow-sm`, `--ds-shadow-lg`, `--ds-shadow-hard` (4px 4px 0 ink) | | |
| Khoảng cách | 4 · 8 · 12 · 16 · 24 · 32 · 48 · 72 px | | |
| Chữ | Be Vietnam Pro; h1 clamp(2.1–3.5rem)/800; h2 clamp(1.6–2.25rem)/800; h3 1.125rem | | |

Lime chỉ dùng làm nền/vệt nhấn, không dùng cho chữ trên nền sáng (tương phản thấp). Chữ trên nền màu nhạt dùng `--ds-ink-*` tương ứng.

## Component

`ds-btn` (primary/ink/lime, ≥44px), `ds-chip` (aria-pressed), `ds-badge` (+ level), `ds-card` (+ sticker), `ds-icon-box`, `ds-eyebrow`, `ds-highlight`, `ds-hero`, `ds-stats`, `ds-feature`, `ds-level`, `ds-tile`, `ds-faq`, `ds-cta`, `ds-lesson`, `ds-search`, `ds-rail`, `ds-aside`, `ds-skeleton`, `ds-state` (empty/error/locked).

## Trạng thái trang bài học

| Trạng thái | Cách xem |
|---|---|
| Loading (skeleton) | `?demo-state=loading` |
| Success | mặc định |
| Empty | tìm từ khóa không có, hoặc `?demo-state=empty` |
| Error + Thử lại | `?demo-state=error` |
| Locked (cần tài khoản) | chọn "Luyện viết AI" |

## Responsive

Điểm gãy 1180 / 900 / 600 / 380 px. ≤1180: lưới 2 cột, cột gợi ý xuống dưới. ≤900: hero 1 cột, thanh kỹ năng thành dải chip cuộn ngang. ≤600: mọi lưới 1 cột, nút full width, ẩn một thẻ nổi trên ảnh hero.

## Chuyển các màn còn lại sang v2 (Prompt 115, 12/12/2026)

Tất cả trang trong `pages/`, `index.html` và `404.html` nạp thêm `css/design-system.css`, `css/ds-bridge.css`, `css/responsive.css` (sau CSS cũ).

`css/ds-bridge.css` không viết lại HTML/JS từng màn. Nó gán lại token cũ (`--bg`, `--ink`, `--card`, `--line`, `--primary-*`, `--radius*`, `--shadow-sm`, `--font-display`) bằng giá trị v2 cho cả sáng (`body:not(.dark)`) và tối (`body.dark`), rồi chỉnh component dùng chung:

| Component | Thay đổi |
|---|---|
| Sidebar | Nền phẳng; mục đang mở là chip nền navy chữ trắng |
| Topbar | Nền trắng 92%, tiêu đề đậm 800 |
| `.btn` | Dạng viên thuốc, viền 1.5px, nút chính phẳng màu xanh ngọc |
| `.card` | Bo 20px, bóng nhẹ v2 |
| Form | Bo 10px, focus viền xanh dương |
| Bảng | Tiêu đề cột chữ hoa nhỏ, hover dòng |
| Tiêu đề | Be Vietnam Pro 800 thay Lora |

Giới hạn: màn **Tự học cá nhân hóa** (`student-personal-learning`) dùng bộ CSS riêng trong `assets/member-experience/`, chỉ được đồng bộ nền/chữ. Các màu viết cứng (hard-coded) trong `extended.css`, `study.css`, `video.css`, `talk.css` giữ nguyên. Muốn bỏ lớp cầu nối, nhóm có thể chuyển dần từng màn sang class `ds-*`.
