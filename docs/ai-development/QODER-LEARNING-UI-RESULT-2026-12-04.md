# Kết quả rà và hoàn thiện UI học tập — 04/12/2026

Phạm vi: tiếp nhận brief `docs/ai-development/LEARNING-CONTENT-AND-PAGE-MAP-2026-12-04.md`, rà các màn sinh viên hiện có, hoàn thiện bốn màn còn lệch ảnh tham chiếu, sau đó rà 16 màn cốt lõi và nối luồng nộp–chấm–phản hồi. Không commit, push hay publish.

## 1. Bản đồ trang → module/dữ liệu → việc đã làm

| Trang | Module | Dữ liệu dùng | Trạng thái trước | Việc đã làm |
|---|---|---|---|---|
| Talk with LinguaFlow | `js/learning/talk.js`, `css/talk.css` | `topics`, `vocabSets`, `flashcards`, `progressLogs` | Overlay khóa toàn màn, chưa có thư viện kịch bản | Thư viện 7 kịch bản lấy từ chủ đề/thẻ thật; tìm kiếm, lọc cấp độ; màn luyện có câu mẫu, nghe mẫu, đánh dấu lượt luyện; ghi rõ AI/micro chưa kết nối |
| Luyện phát âm | `js/learning/pronunciation.js`, `css/study.css` | `flashcards`, `progressLogs` | Danh sách từ, chưa có tổng quan nhóm âm | Thêm tổng quan tiến độ, 16 nhóm âm đầu từ IPA, chip lọc, thanh tiến độ; giữ nguyên recorder và studio |
| Luyện nghe | `js/learning/listening.js`, `css/study.css` | `listeningLessons`, `progressLogs` | Chỉ có danh sách đơn giản, chưa có bài gần nhất | Thẻ bài luyện, bài gần nhất theo log mới nhất, nút mở/đóng bài, giữ player, gap-fill, dictation, transcript, tra từ |
| Quiz & kiến thức | `js/learning/quiz.js`, `css/study.css` | `quizzes`, `quizResults`, `reviewPlans`, `progressLogs` | Vào làm bài ngay, chưa có màn hướng dẫn/đồng hồ | Hero luyện đề, danh sách đề, màn hướng dẫn, đồng hồ đếm ngược ước tính không khóa bài, kết quả và điểm gần nhất |
| Dashboard, video, đọc, ngữ pháp, từ điển | Các module cũ | Dữ liệu hiện có | Đã bám ảnh từ lượt trước | Không sửa trong lượt này |

Ngoài ra đã bổ sung `css/study.css` vào `pages/student-listening.html` và `pages/student-quiz.html`; trước đó hai trang thiếu stylesheet nên CSS mới không được áp dụng. `db.json` gốc được đồng bộ từ `assets/data/db.json` vì thiếu khóa `videoRecommendations` và làm test dữ liệu thất bại.

## 2. Nội dung đã triển khai

- **Talk:** kịch bản demo lấy tiêu đề/mô tả từ `topics`, câu mẫu lấy từ `flashcards.example_en`; nút nghe dùng Web Speech; nút đánh dấu lưu `progressLogs.kind = "speaking"` (5 phút ước tính). Không thu âm, không chấm điểm, không gọi AI.
- **Phát âm:** nhóm âm đầu suy ra từ ký hiệu IPA; tiến độ chỉ tính lượt tự đánh dấu; lọc theo nhóm/cấp độ/từ loại/tìm kiếm; đánh dấu lưu `progressLogs.kind = "pronunciation"` (1 phút).
- **Nghe:** thời lượng hiển thị từ `duration_sec` và ghi “ước tính”; bài gần nhất lấy theo ngày rồi thời điểm tạo; nộp bài lưu `progressLogs` với số câu đúng; không thay đổi logic chấm.
- **Quiz:** điểm /10 và thời gian đều ghi “ước tính”; đồng hồ chỉ nhắc, không tự nộp/khóa bài; khi nộp hiển thị “Đã nộp · ước tính”; giữ khóa lựa chọn đầu tiên, giải thích từng phương án, lưu `quizResults` hoặc `reviewPlans.lastPractice`.

## 3. Kiểm chứng đã chạy

- `node --check` cho bốn module đã sửa: không lỗi cú pháp.
- `npm test`: **178/178 đạt, 0 lỗi** (lần đầu 177/178 do `db.json` gốc thiếu `videoRecommendations`; sau khi đồng bộ thì đạt toàn bộ).
- Playwright Chromium, bốn trang × ba kích thước 1440/768/390: **0 tràn ngang, 0 lỗi console** ở cả 12 lượt tải.
- Luồng tương tác:
  - Talk: mở kịch bản, thấy 3 câu mẫu, trạng thái “Chưa kết nối được”; đánh dấu lưu được một `progressLogs` loại `speaking`; quay lại thư viện được.
  - Phát âm: lọc `/r/` còn đúng 3 từ (routine, responsibility, reliable), studio đổi sang từ đầu tiên; đánh dấu lưu `progressLogs` loại `pronunciation`, tổng quan và nhóm `/r/` tăng lên 1.
  - Nghe: mở bài A2 thấy 4 ô điền; nộp đúng 4/4 lưu log `listening`; khối “Bài luyện gần nhất” cập nhật đúng bài, ngày và 4/4; nút “Danh sách bài” đóng bài và cuộn về catalog dưới topbar.
  - Quiz: màn hướng dẫn có 4 quy tắc; đồng hồ chạy từ 08:00 xuống 07:52; chọn đủ 5 câu và nộp lưu kết quả 10/10, điểm gần nhất cập nhật, đồng hồ chuyển “Đã nộp · ước tính”; nộp thiếu câu không tạo kết quả.
- Các lỗi phát hiện trong lúc kiểm tra và đã sửa: thiếu link `study.css` ở hai trang; nhãn `sr-only` gây tràn 17px ở Talk 390px; “bài gần nhất” bỏ mất ngày/điểm do nhầm log với lesson; nút quay lại danh sách chưa cuộn đúng; thanh tiến độ phát âm co về 0; đồng hồ quiz chưa báo trạng thái đã nộp.

Các log/kết quả nêu trên chỉ nằm trong LocalStorage của trình duyệt kiểm thử, không ghi vào dữ liệu seed và không phải điểm thật của sinh viên.

## 4. Giới hạn và việc nhóm cần làm

- Chưa có AI, micro hay chấm phát âm thật. Web Speech phụ thuộc giọng của thiết bị; thời lượng đọc ước tính 130 từ/phút, không phải audio thu sẵn.
- Chưa nghe kiểm tra chất lượng âm thanh thực tế; Playwright chạy headless nên chỉ xác nhận nút và trạng thái, không xác nhận âm thanh phát ra.
- Mới kiểm tra Chromium tự động; chưa kiểm tra Cốc Cốc, Safari, Firefox hoặc thiết bị thật.
- Nội dung tiếng Anh, IPA, đáp án và transcript vẫn là dữ liệu mẫu; nhóm cần rà ngôn ngữ và độ chính xác trước khi dùng để đánh giá.
- Ảnh minh họa Talk là hình nội bộ, không lấy từ Studee; chưa kiểm tra quyền của mọi asset/video bên thứ ba.
- `dist/` không được dựng lại trong lượt này nên vẫn là bản cũ; không dùng `dist/` để đối chiếu thay đổi mới.
- Không commit, push hay publish. Không tạo PR, điểm, video hoặc phê duyệt.

## 5. Gợi ý nhóm tự kiểm chứng

1. Mở bốn trang ở 1440/768/390, kiểm tra tràn ngang và thao tác như mục 3.
2. Nghe thử Web Speech trên Chrome/Cốc Cốc thật; ghi rõ giọng đọc và tốc độ có phù hợp sinh viên không.
3. Rà lại câu mẫu Talk, IPA/nghĩa, transcript và đáp án quiz; sửa trực tiếp nếu cần.
4. Chạy `npm test` lại sau khi sửa dữ liệu; không sửa tay kết quả test.

## 6. Rà 16 màn cốt lõi và luồng phản hồi

Đối chiếu `docs/screen-list.md`: cả 16 màn cốt lõi đều có tệp HTML, route và module render được, không có màn nào còn là khung rỗng. Lượt rà này không thay schema hay nghiệp vụ; chỉ bổ sung điểm vào cho luồng đã có và sửa lỗi responsive.

| Mã | Màn | Hiện trạng sau rà | Gap đã xử lý / còn lại |
|---|---|---|---|
| G01 | Home khách | Chọn cấp độ, học liệu active, empty theo cấp | Đã sửa tràn 9px ở 390px do trang trí hero; không sao chép asset Studee |
| G02 | Visitor preview | Flashcard lật, nghe từ, quiz một câu, không lưu | Đủ luồng học thử; dữ liệu là mẫu |
| G03 | Register | Tạo student/teacher, kiểm trùng email, validation | Chỉ là đăng ký mô phỏng LocalStorage, không có xác thực thật |
| S01 | Student dashboard | Tiến độ, checklist, kế hoạch, việc chưa nộp | **Thêm “Bài đã nộp & phản hồi”**: điểm chính thức, nhận xét, trạng thái chờ chấm, liên kết mở bài |
| S02 | Student flashcard | Lật thẻ, nghe, đánh giá ghi nhớ, lưu tiến độ | Không sửa lượt này |
| S03 | Student listening | Catalog, bài gần nhất, nghe/điền/transcript, lưu log | Đã hoàn thiện ở mục 1–3 |
| S04 | Student quiz | Hướng dẫn, đồng hồ ước tính, giải thích, lưu kết quả | Đã hoàn thiện ở mục 1–3 |
| S05 | Student submission | Nháp, nộp/cập nhật, khóa khi hết hạn/đã chấm, xem điểm và phản hồi | Luồng đầu-cuối hoạt động; đã kiểm tra lại |
| T01 | Teacher dashboard | Theo dõi lớp, cảnh báo kỹ năng, xem bài theo sinh viên | **Thêm “Chấm bài (N)” và “Bài chờ chấm”**, liên kết thẳng tới bài nộp |
| T02 | Teacher vocabulary | CRUD chủ đề/bộ từ/thẻ, lưu trữ, chặn xóa đang dùng | Đã sửa tràn 17px do nhãn `.sr-only` ở mobile |
| T03 | Teacher content | Quiz/bài nghe/video, soạn câu hỏi, validation | Đã sửa tràn 17px ở mobile |
| T04 | Teacher assignments | Giao bài, hạn, từ khóa, học liệu, trạng thái từng SV | Không sửa lượt này |
| T05 | Teacher grading | Lọc bài, đọc/nghe mô phỏng, AI tham khảo, công bố điểm | Đã kiểm tra chấm thật trong trình duyệt test |
| A01 | Admin dashboard | Quy mô, học liệu, lượt quiz, bài nộp | Không sửa lượt này |
| A02 | Admin users | CRUD mềm, vai trò, tự khóa bị chặn | Đã sửa tràn 17px ở mobile |
| A03 | Admin config | Cấp độ, loại bài, chủ đề | Đã sửa tràn 17px ở mobile |

Trạng thái chung đang có: loading ở app shell, empty ở danh sách, success qua toast, error có màn retry/khôi phục và nút mô phỏng lỗi, disabled ở bài đã khóa/tài khoản tự thao tác, pending/graded/late ở bài nộp, archived ở học liệu và người dùng, draft ở học liệu và bản nháp bài làm. Hệ thống chưa có nghiệp vụ “rejected” nên không gắn nhãn này cho bài nộp. Shared view C04 (`404.html`) và C08 (`pages/state-gallery.html`) đã được bổ sung ở mục 11; đây là phần ngoài 16 màn cốt lõi.

## 7. Kiểm chứng lượt rà mở rộng

- `npm test`: **178/178 đạt, 0 lỗi** sau khi sửa dashboard và CSS.
- Playwright Chromium tải đủ **16 màn × 1440/390**: **0 lỗi console, 0 tràn ngang**. Trước khi sửa, T02/T03/A02/A03 tràn 407/390 và G01 tràn 399/390.
- Luồng đầu-cuối trong trình duyệt kiểm thử:
  - Sinh viên 1 mở bài 501 đã chấm, thấy đúng **8/10** và phản hồi mẫu; dashboard hiển thị cùng thông tin.
  - Giảng viên 5 thấy 2 bài chờ chấm; mở bài 806, nhập **8.5** và phản hồi, công bố thành công.
  - Sinh viên 1 mở lại bài 506, thấy đúng **8.5** và phản hồi mới; liên kết từ dashboard mở đúng bài.
- Thẻ “Bài đã nộp & phản hồi” và “Bài chờ chấm” đều dùng dữ liệu `submissions`/`assignments`/`users` hiện có, không thêm bảng hay API giả.

Điểm 8.5 và phản hồi mới chỉ tồn tại trong LocalStorage của trình duyệt kiểm thử, không được ghi vào seed và không phải điểm thật của sinh viên.

## 8. Phần còn lại và giới hạn

- C04 và C08 đã có trang HTML; frame online cho C01–C09, Figma frame và OBS cho 16 màn vẫn chưa có.
- Không có backend, xác thực thật, AI thật, micro thật hoặc đồng bộ đa thiết bị; toàn bộ là mock/LocalStorage và Web Speech.
- Chỉ kiểm tra Chromium tự động; chưa kiểm tra Cốc Cốc, Safari, Firefox, thiết bị thật, trình đọc màn hình hoặc âm thanh phát ra.
- Nội dung tiếng Anh, IPA, transcript, đáp án và phản hồi mẫu vẫn cần nhóm rà lại.
- `dist/` chưa dựng lại nên không phản ánh các thay đổi này.
- Không commit, push, publish; không tạo PR, điểm, video hoặc phê duyệt.

## 9. Cập nhật yêu cầu về stack

Yêu cầu mới không giới hạn ngôn ngữ/công nghệ, nhưng ưu tiên mục tiêu website, khả năng triển khai, bảo trì và trải nghiệm nhóm; không đổi stack chỉ để đổi và không làm mất dữ liệu/luồng đang có. Đã giữ nguyên HTML/CSS native + JavaScript ES module + Mock API/LocalStorage và ghi rõ lý do, dependency, cách chạy, kiểm chứng, điều kiện nên đổi cùng ràng buộc bảo toàn dữ liệu trong mục “Stack, dependency và lý do giữ” của `README.md`. Không thay mã nguồn, schema hay dependency; `npm test` vẫn đạt 178/178. Nếu nhóm chọn backend/framework trong tương lai, cần migration và kiểm thử hồi quy trước khi thay.

## 10. Bảo toàn dữ liệu kiểm thử

Lượt test quiz 10/10 trước đó chạy trong context Playwright tạm và không ghi vào profile trình duyệt thật hay seed. Kiểm tra lại Codex/Cốc Cốc (trên bản sao LocalStorage) thấy đúng số bản ghi seed: 6 kết quả ở DB cũ `localhost` và 8 kết quả ở DB hiện tại `127.0.0.1`, không có bản ghi ngày 04/12. Chạy lại luồng trong context cách ly mới: nộp 10/10 tạo tạm id 609 (8 → 9 kết quả); đóng context, mở context mới trở lại 8 kết quả, không còn id 609. Không xóa bản ghi demo id 608/id 6. Đã dọn bản sao profile và artifact `/tmp/lf-*`, dừng server cổng 5179; SHA-256 các tệp seed không đổi.

## 11. Bổ sung C04 Not found và C08 state gallery

Đã dựng `404.html` ở gốc dùng chung guest shell: hiển thị lỗi 404, không lộ dữ liệu nội bộ, có CTA về trang chủ; nếu session hợp lệ thì thêm nút mở đúng dashboard vai trò, nếu chưa đăng nhập thì mở hộp thoại đăng nhập demo. Host có custom 404 (ví dụ GitHub Pages) dùng tệp này; `python3 -m http.server` vẫn trả 404 mặc định cho URL sai nên phải mở trực tiếp `/404.html`.

Đã dựng `pages/state-gallery.html` (design-only, không phải màn core thứ 17) với 9 mẫu Loading, Empty (chưa có dữ liệu và bộ lọc không khớp), Success, Error, Pending, Rejected, Completed, Archived, Disabled. Pending/Completed lấy từ submission seed hiện có; Rejected chỉ minh họa panel AI C09, không thêm trạng thái từ chối bài nộp; các nút demo chỉ phát toast, không ghi dữ liệu.

Kiểm chứng: `npm test` **181/181** (thêm 3 test cho shared views). Playwright Chromium mở `404.html` và `pages/state-gallery.html` ở 1440/390: 0 lỗi console, 0 tràn ngang; gallery có đủ 9 thẻ; 404 hiện đúng CTA theo session sinh viên và CTA đăng nhập demo mở được hộp thoại; bấm nút demo chỉ hiện toast và `revision`/số bản ghi LocalStorage không đổi. Chưa kiểm tra Cốc Cốc/Safari/Firefox, thiết bị thật; chưa có frame Figma/OBS; không commit/push/publish.
