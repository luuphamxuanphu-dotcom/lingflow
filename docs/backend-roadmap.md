# LinguaFlow · Chặng 1
Ngày rà soát 05/12/2026. Phạm vi của đợt đầu là nhập video gần đây từ một kênh và bảo toàn dữ liệu khi đồng bộ lỗi. Chặng 2 cần kết quả kiểm thử cả tám mục.

## Kiến trúc và thứ tự thực hiện

Ứng dụng chính dùng HTML/JS, js/api.js và LocalStorage. Máy chủ Node trong server.js chạy riêng ở localhost, lưu thư viện và tiến độ video bằng tệp JSON. Bản Sites tĩnh cần một máy chủ API riêng để dùng dịch vụ mới. API video cũ nhận userId từ client. Trước khi cho nhiều người dùng chung máy chủ, cần xác thực phiên ở server, ràng buộc chủ sở hữu và di chuyển dữ liệu có kiểm soát.

| Mục | Hiện có và việc cần thực hiện | Kiểm tra để nghiệm thu |
|---|---|---|
| Nền tảng | Chuyển từ phiên demo sang tài khoản và session cookie phía server, DB dùng chung, migration có sao lưu, phân quyền theo thao tác và chủ sở hữu. | Kiểm tra khách, sinh viên, giảng viên, admin qua HTTP. Hai tài khoản độc lập không đọc hoặc ghi chéo dữ liệu cá nhân. |
| 1.1 Nguồn tài liệu | Đợt này nối feed YouTube vào màn Nguồn học liệu và danh mục sinh viên. Tiếp theo chuyển duyệt, sửa, ẩn và lưu trữ lên DB dùng chung, bổ sung chủ đề, A1–C2, kỹ năng cho từng loại tài liệu. Feed công khai chỉ trả các video gần đây. Nếu cần lịch sử toàn kênh, tích hợp Data API với phân trang playlist uploads. | Thêm theo ID, handle và URL. Sau khi duyệt, sinh viên ở thiết bị khác phải thấy đúng danh mục. Kiểm tra ẩn, hiện và mất mạng. |
| 1.2 Giao bài | js/teaching/assignments.js có hạn, từ khóa, danh sách sinh viên và cho nộp muộn. Mở rộng loại học liệu, lớp/nhóm, điểm tối đa, rubric; gắn bản nộp và phản hồi từ js/teaching/grading.js với quyền lớp. | Giao cho nhóm, cá nhân; kiểm tra đúng hạn/trễ và sinh viên ngoài nhóm. Điểm vượt mức bị từ chối. |
| 1.3 Nguồn thành viên | ZIP có 20 view: home, onboarding, placement, dashboard, path, planner, listening, speaking, pronunciation, reading, writing, conversation, flashcards, grammar, dictionary, exams, focus, rewards, profile, pricing. Core, data, icons, 6 bộ CSS, ảnh và token thiết kế đã được đối chiếu với assets/member-experience. Ưu tiên ghép các luồng học và dùng chung tiến độ; pricing và landing riêng không thuộc luồng chính. | Kiểm tra từng route theo vai trò, giữ tiến độ hồ sơ cũ; học liệu từ ZIP được nhập một lần. |
| 1.4 Phần thưởng | member-progress.js đã ghi sự kiện học; XP và phần thưởng cá nhân còn ở trình duyệt. Tạo sổ thưởng trên server, khóa duy nhất theo sinh viên, loại sự kiện và bài, xác nhận hoàn tất từ dữ liệu bài nộp; tính streak theo ngày học. | Hai yêu cầu đồng thời chỉ cộng một lần. Kiểm tra ranh giới ngày, mốc thưởng và lịch sử. |
| 1.5 Claude | Hội thoại hiện có phần mô phỏng. Tạo proxy chỉ đọc khóa ở server, lưu hội thoại theo tài khoản; admin quản lý phiên bản persona, FAQ, rubric, model và thử cấu hình trước khi kích hoạt. | Tách lịch sử người dùng, xử lý thiếu key, timeout và quota; rollback phiên bản prompt. |
| 1.6 Giọng mạng | player.js, ui.js và core.js của thành viên còn gọi giọng hệ thống. Thay các điểm phát/dừng bằng dịch vụ audio mạng dùng chung, có lựa chọn giọng, tốc độ và cache. Giữ nguồn audio đã thu nếu có. | Kiểm tra UK/US, đổi giọng, cache, hủy phát và lỗi cả hai nguồn; kiểm tra toàn bộ đường gọi speechSynthesis đã bỏ. |
| 1.7 Chấm viết | Có luồng nộp và chấm của giảng viên; cần chấm tham khảo theo rubric, chỉ ra lỗi trong câu gốc và gợi ý viết lại. Lưu bản nháp đánh giá tách khỏi điểm chính thức. | Kiểm tra bài rỗng, lệch đề, thiếu từ khóa, lỗi nhà cung cấp và giảng viên sửa/duyệt. |
| 1.8 Từ điển | Tái dùng dictionary-api.js, translation-api.js và thẻ từ video. Bổ sung tùy chọn hover theo tài khoản, debounce/hủy truy vấn cũ, cache theo từ và ngôn ngữ. | Bật/tắt tức thì; từ có IPA, thiếu nghĩa, đổi từ nhanh, lỗi mạng và thao tác chạm. |

## Chạy lại phần đã triển khai

Cần Node và Python 3.9 trở lên. Tại thư mục dự án chạy `npm start`. Mở Nguồn học liệu bằng tài khoản demo giảng viên hoặc admin, chọn **Nhập kênh YouTube** rồi nhập `@bbclearningenglish`. Nguồn chưa có sẽ ở trạng thái chờ duyệt; bật nguồn để thấy video ở thư viện cùng kho trình duyệt. Với nguồn đã lưu, dùng **Đồng bộ video từ kênh**. Trang có đường thêm thủ công khi không truy cập được YouTube.

`GET /api/youtube/channel?channel=...` đọc metadata và Atom feed công khai, trả id, name, avatar và videos (id, title). Thiếu avatar có thể dùng chữ đầu tên kênh. Dữ liệu quản lý chỉ được ghi khi đọc thành công. Lỗi đầu vào trả 400; lỗi nguồn trả 502; lỗi khởi chạy bộ đọc hoặc hết thời gian ở Node trả 503. Bản feed không cung cấp thời lượng đầy đủ.

Chạy `npm test`. Đợt này đạt 191/191 test. Dùng HTTP localhost và kho tạm đã kiểm tra handle BBC trả 200, 15 video và avatar; URL ngoài YouTube trả 400. Kiểm tra API video bằng một payload chứa mục lỗi và bằng lỗi ghi đĩa có chủ đích: dữ liệu đã lưu nguyên vẹn và yêu cầu hợp lệ sau đó thành công. Chưa kiểm thử giao diện bằng trình duyệt ở đợt này.

### Đợt tiếp theo · 05/12/2026
Đã nối đăng nhập, đăng ký sinh viên, phân quyền API quản lý kênh và kho YouTube dùng chung vào SQLite. Chromium với hai hồ sơ riêng kiểm tra kênh Computerphile ở ba trạng thái chờ, bật và tắt, giữ phiên và danh mục khi khởi động lại Node. Bộ thẻ, bài nghe, quiz và bài giao vẫn thuộc phần cần di chuyển. Hướng dẫn cấp tài khoản và chạy trên LAN ở README.
