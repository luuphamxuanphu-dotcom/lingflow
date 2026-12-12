---
name: web-cloner
description: Dùng khi người dùng gửi URL hoặc ảnh chụp màn hình một trang web để tham khảo, phân tích hoặc tái tạo bố cục cho LinguaFlow. Chụp ảnh Desktop/Mobile bằng Playwright, trích xuất design token, tách component, dựng lại bằng HTML/CSS/JS thuần rồi so ảnh lặp đến khi khớp.
---

# Web Cloner — tái tạo bố cục từ trang tham khảo

Mục tiêu là học **bố cục, nhịp khoảng cách và hành vi** của trang tham khảo rồi dựng lại bằng design system của LinguaFlow. Không sao chép logo, thương hiệu, văn bản, ảnh hay mã nguồn có bản quyền của trang gốc.

## 0. Trước khi bắt đầu

1. Đọc `CLAUDE.md`, `AGENTS.md`, `css/linguaflow-tokens.css` và trang đích trong `pages/` (nếu đang sửa trang có sẵn).
2. Xác định đầu vào:
   - **URL** → dùng Playwright MCP (`browser_navigate`, `browser_resize`, `browser_take_screenshot`, `browser_evaluate`, `browser_snapshot`). Nếu Playwright MCP chưa kết nối, dùng trình duyệt tích hợp của Claude (`mcp__Claude_Browser__*`) hoặc script `require('playwright')`.
   - **Ảnh chụp** → đọc ảnh bằng công cụ Read, bỏ qua bước 1.1–1.2, ước lượng token từ ảnh và ghi rõ là ước lượng.
3. Trang yêu cầu đăng nhập, CAPTCHA hoặc chặn bot: dừng và báo người dùng, không vượt qua.

## 1. Thu thập và trích xuất token

1. Chụp full-page ở **1440×900** (desktop) và **375×812** (mobile). Lưu vào `output/clone/<ten-trang>/reference-{desktop,mobile}.png` (thư mục `output/` không phải mã nộp).
2. Trích xuất token bằng `browser_evaluate`, ví dụ:

   ```js
   () => {
     const pick = (el) => { const s = getComputedStyle(el); return {
       tag: el.tagName, color: s.color, bg: s.backgroundColor, font: s.fontFamily,
       size: s.fontSize, weight: s.fontWeight, lh: s.lineHeight,
       radius: s.borderRadius, shadow: s.boxShadow, pad: s.padding, gap: s.gap }; };
     return [...document.querySelectorAll("h1,h2,h3,p,a,button,nav,header,section,footer,[class*=card]")]
       .slice(0, 120).map(pick);
   }
   ```
3. Gom thành bảng: màu (Hex + RGB, tần suất), thang chữ (size/weight/line-height), border-radius, shadow, spacing (bội số 4/8 px), breakpoint quan sát được.
4. **Ánh xạ sang token LinguaFlow**: ưu tiên biến có sẵn (`--primary`, `--bg`, `--ink`, `--line`, `--accent`…). Chỉ thêm biến mới vào `css/linguaflow-tokens.css` khi không có biến tương đương, kèm comment nguồn tham khảo.

## 2. Phân rã component

Vẽ cây bố cục dạng văn bản trước khi viết mã:

```
Page
├─ Navbar (logo, links, CTA, menu mobile)
├─ Hero (tiêu đề, mô tả, CTA, minh họa)
├─ FeatureGrid (card × n)
├─ InteractiveDemo (flashcard / dictation / quiz mẫu)
└─ Footer
```

Với mỗi component ghi: vai trò, HTML ngữ nghĩa (`header`, `nav`, `main`, `section`, `article`, `footer`), trạng thái (hover, focus, active, disabled), hành vi responsive. Tái dùng component có sẵn trong `js/components/` và class trong `css/linguaflow-ui.css` trước khi tạo mới.

## 3. Viết mã

- **Stack bắt buộc của học phần**: HTML5 ngữ nghĩa + CSS thuần + JavaScript ES module. Không thêm React/Tailwind/bundler.
- Trang mới đặt ở `pages/<vai-tro>-<ten>.html`, khai báo `data-page`/`data-role` như các trang hiện có. CSS chung vào `css/style.css`, media query vào `css/responsive.css` (yêu cầu Mốc 2); CSS riêng chỉ khi thật cần.
- Mobile-first, không tràn ngang ở 320–1440 px, vùng chạm ≥ 44 px, focus nhìn thấy được, hỗ trợ `prefers-reduced-motion`.
- **Icon**: ưu tiên SVG Lucide đã có trong `assets/icons/lucide/` (giữ `LICENSE`). Cần icon mới thì tải từ kho chính thức Lucide/Heroicons và lưu kèm giấy phép.
- **Ảnh chết/ảnh có bản quyền**: thay bằng ảnh có sẵn trong `assets/images/`, SVG placeholder tự vẽ hoặc khối gradient từ token; luôn có `alt` và `width/height`.
- Văn bản demo phải đánh dấu là dữ liệu mẫu; nội dung tiếng Anh phải kiểm chứng chính tả/ngữ pháp.

## 4. Vòng lặp tự sửa (Visual Verification)

1. Chạy server cục bộ: `npm start` (http://127.0.0.1:5179) hoặc `python -m http.server 5179 --bind 127.0.0.1`.
2. Chụp kết quả ở cùng viewport → `output/clone/<ten-trang>/result-{desktop,mobile}.png`.
3. So sánh với ảnh tham khảo theo thứ tự: khung bố cục (vị trí, tỉ lệ cột) → khoảng cách → chữ → màu → chi tiết (radius, shadow).
4. Đo độ khớp: nếu có `pixelmatch`/`pngjs` thì tính % pixel khác (chỉ cài khi người dùng đồng ý); nếu không, so sánh bằng mắt theo checklist trên và ghi rõ là đánh giá thủ công.
5. Sửa CSS, chụp lại, lặp **tối đa 5 vòng** hoặc tới khi bố cục khớp ≥ 95%. Khác biệt cố ý (thương hiệu, nội dung, ảnh thay thế) được loại khỏi phép so và liệt kê riêng.
6. Kiểm tra console không có lỗi và không tràn ngang (`document.documentElement.scrollWidth <= innerWidth`).

## 5. Bàn giao

- Báo: trang tham khảo, token đã trích xuất, component đã dựng, file đã sửa, % khớp (cách đo), khác biệt còn lại.
- Chạy skill `fullstack-qa-verifier` trước khi báo hoàn thành.
- Ghi prompt vào `docs/prompts-log.md` và tóm tắt vào `docs/ai-usage-report.md` theo `AGENTS.md`.
