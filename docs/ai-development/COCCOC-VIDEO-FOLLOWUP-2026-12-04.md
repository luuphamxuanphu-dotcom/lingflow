# Qoder — sửa sau kiểm thử Cốc Cốc 04/12/2026

## Minh chứng trực tiếp của Codex
- Mở localhost:5179/pages/student-video.html trên Cốc Cốc, tài khoản demo Đông. Bài có URL YouTube M7lc1UVf-VE, tên dữ liệu cũ bị thiếu chữ đầu: ouTube Player Vocabulary.
- Click Nghe câu mẫu rồi Play trong iframe: nút chuyển Tạm dừng, đồng hồ 00:30 rồi 00:33; caption YouTube thay đổi. Xác nhận phát video thật, không chỉ iframe tải.
- Click mốc câu 2: đồng hồ về 00:20, iframe phát. Transcript LinguaFlow là YouTube IFrame Player API nhưng caption thật là And this week I'm really excited to talk to you about. Đây là dữ liệu test kỹ thuật, chưa phải transcript bài học chính xác. Không suy đoán phụ đề Studee được trích bằng MP3.
- Click Thu âm, cho phép microphone lần này: browser báo mic đang ghi; Dừng sau 5 giây: hiện Đã thu xong 5/30 giây và audio nghe lại. Đã click Play bản thu, nhưng chưa xác nhận chất lượng âm thanh bằng nghe trực tiếp; chưa test tự dừng 30 giây.
- Sau lưu tiến độ/reload/mở lại vẫn 8%. Không khẳng định tiến độ tăng vì phần xem lại nằm trong khoảng đã xem trước. Sau thao tác chọn đáp án/chấm/reload chưa thấy lựa chọn phục hồi; thao tác reload có thể quá sớm, cần tái hiện có chờ trạng thái lưu trước khi kết luận lỗi.
- Đối chiếu live Studee cùng cửa sổ 1920x1080 (viewport trừ chrome/toolbar): trang /practice/video/vid_01M8TDKAGBZPCX77BNP9FBH3CM, BBC KLf25wR7bNQ. Studee nội dung bắt đầu x~288, player tới x~1105, panel phải x~1130; LinguaFlow nội dung x~348, player tới x~1076, panel phải x~1098. Số đo từ ảnh màn hình, không phải computed CSS.
- Studee điều khiển compact ngay dưới video, Phát câu/Lặp câu bên trái, tốc độ bên phải; transcript hiện câu ngay dưới một dòng hướng dẫn. LinguaFlow controls nằm fieldset cao, nhiều dòng tra cứu/tìm kiếm/hướng dẫn đẩy câu xuống dưới. Studee có thanh thu gọn player; LinguaFlow chưa có.

## Nhiệm vụ theo thứ tự
1. Audit code hiện tại trước; không làm lại các trang đã hoàn thành. Giữ thương hiệu và chức năng/mock data hiện có.
2. Sửa UI video: mở rộng vùng nội dung desktop để giảm gutter, ưu tiên player ~54%/panel ~46%; controls sát player và gọn; đưa tra cứu/tìm kiếm nâng cao vào disclosure có nhãn truy cập được, giữ chức năng click từ/timestamp, tự cuộn và tìm câu. Không xóa selector test; chỉnh test nếu trạng thái disclosure cần mở theo thao tác thật.
3. Kiểm thử race khi chấm bài rồi reload: chờ xác nhận save, bảo đảm khôi phục đáp án/điểm. Chỉ sửa nếu tái hiện được; báo rõ kết quả.
4. Thêm lời nhắc bản thu tạm trong RAM/mất khi đổi chế độ hoặc rời trang nếu chưa có; kiểm tra dừng microphone khi đổi chế độ/rời bài và tự dừng 30s. Không tải bản thu lên dịch vụ ngoài.
5. Không tự sửa dữ liệu người dùng hoặc gán transcript giả cho YouTube; đề xuất cơ chế đánh dấu học liệu demo/chưa duyệt riêng, không tự công bố nội dung. Tên thiếu chữ đầu là dữ liệu test cũ, không tự migration ghi đè.

## Phạm vi và nghiệm thu
Đọc AGENTS.md và ảnh docs/design/studee-reference-shots/. Ưu tiên css/video.css, js/learning/video.js, js/components/video-player.js, js/learning/video-practice.js và test liên quan; không đụng module khác, không commit/push/publish. npm test; browser video-practice + integrity; responsive 1440/768/390, keyboard disclosure. Ghi kết quả thực tế vào docs/ai-development/QODER-COCCOC-FOLLOWUP-RESULT.md, không tự nhận đã test Cốc Cốc/microphone thật. Codex giữ quyền ghi log prompt 058 để tránh trùng STT. Cuối báo cáo ghi nhiệm vụ tiếp theo cho Codex.
