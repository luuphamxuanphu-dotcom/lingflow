# Khai báo sử dụng AI — LinguaFlow BTL-07

## Nhật ký prompt và quy tắc đồng hành (02/12/2026)

Nhật ký chi tiết ở [prompts-log.md](prompts-log.md), quy tắc cho các phiên AI làm việc trong repo ở [AGENTS.md](../AGENTS.md). Ghi mọi yêu cầu, kể cả hỏi giải thích và chỉnh sửa nhỏ; cập nhật cả hai tài liệu nhật ký/báo cáo theo từng lượt. Những mục hồi tố chỉ là ý chính từ hội thoại, không khẳng định là prompt nguyên văn hoặc có thời điểm gửi chính xác.

- **Prompt 006:** Người dùng yêu cầu mở LinguaFlow trong VS Code và tích hợp AI. Codex mở workspace, cài Codex `openai.chatgpt` 26.1123.91003, Claude Code `anthropic.claude-code` 2.1.334 và Google Antigravity `google.google-antigravity` 1.13.0; xác nhận bằng danh sách extension sau cài. AI tạo `.vscode/extensions.json` và `docs/vscode-ai-setup.md`. Chưa xác nhận đăng nhập hoặc chạy model trong VS Code. Việc cài Claude/Antigravity không đồng nghĩa các công cụ đó đã tạo code cho dự án.
- **Prompt 007:** Người dùng giao vai trò Tech Lead, Repo & AI-Log Keeper và Mentor, yêu cầu ghi nhớ quy tắc xuyên suốt. AI tạo AGENTS.md và prompts-log.md, ghi rõ 4 mốc theo brief, yêu cầu UI/nghiệp vụ/AI/Git/OBS, lập 6 mục hồi tố và mục hiện tại. Đây là thay đổi tài liệu; chưa có chỉnh sửa web, commit, PR hoặc minh chứng OBS mới.

Nhóm cần đối chiếu mốc 06/12/2026, 20/12/2026, 03/01/2027, 15/01/2027 với LMS; kiểm chứng code/học liệu và ghi trung thực đóng góp tự sửa. Không coi ký hiệu cite:1/cite:2 trong prompt là nguồn đã được xác minh.

## Công cụ và mục đích

OpenAI Codex được dùng để dựng bản nháp nguyên mẫu frontend theo yêu cầu của người dùng và nội dung đề bài BTL-07 được cung cấp. AI không tạo minh chứng Git/PR, Figma, Trello hoặc video OBS cho nhóm.

## Prompt chính

Xây dựng frontend đa trang, 4 vai trò, 16 màn hình bằng HTML/CSS/JavaScript ES6; Mock API + LocalStorage; mỗi thực thể 5–8 bản ghi; đầy đủ học liệu, luyện tập, giao/nộp/chấm bài, quản trị, validation và trạng thái UI; comment giải thích để sinh viên tự làm lại được.

## Phần AI sinh

Khung HTML 16 trang, stylesheet và responsive, các module JavaScript, dữ liệu mẫu, hướng dẫn kiến trúc và kiểm thử. Nội dung học tiếng Anh và feedback mẫu là dữ liệu minh họa do AI soạn, nhóm cần tự kiểm chứng ngôn ngữ.

## Phần sinh viên tự sửa

**Chưa ghi nhận.** Nhóm điền trung thực tên thành viên, tệp đã sửa, lý do, commit và minh chứng sau khi thực sự làm. Không nhận phần AI sinh là phần tự viết.

| Thành viên | Tệp/tính năng tự sửa | Điều đã hiểu | Commit / video |
|---|---|---|---|
| NGUYỄN HOÀ ĐÔNG (SV1) | Chưa bổ sung | Chưa bổ sung | Chưa bổ sung |
| PHAM XUAN PHU (SV2) | Chưa bổ sung | Chưa bổ sung | Chưa bổ sung |
| NGUYEN ANH DUONG (SV3) | Chưa bổ sung | Chưa bổ sung | Chưa bổ sung |

## Kiểm chứng

Xem `manual-test.md` và bộ kiểm tra tự động. Kết quả thực chạy được lưu ở `verification.md` khi hoàn thành. Nhóm cần bổ sung kiểm thử trình duyệt và thao tác tự sửa trực tiếp trước khi nộp.

## Mock và thật

Thật trong phạm vi frontend: form, điều hướng, lọc, CRUD LocalStorage, tính điểm quiz, phản hồi, chặn trạng thái, phát giọng Web Speech khi thiết bị hỗ trợ.

Mô phỏng: xác thực, quyền truy cập, máy chủ API, lớp học, tải tệp nói (chỉ tên tệp), phút học ước lượng. Không có AI chấm điểm hoặc LLM API.

## Điều cần học lại

Theo dõi một sự kiện từ nút bấm → validation → API → dữ liệu lưu → render; giải thích vì sao tiến độ tách theo sinh viên; chứng minh cập nhật điểm ở một vai trò xuất hiện ở vai trò còn lại. Xem các bài tập trong mentor-guide.md.

## Bản mở rộng chuyên sâu (02/12/2026)

AI tiếp tục sinh các module SRS, assessment, analytics, AI mô phỏng, giao diện learning/teaching, component AI panel, player và Live Preview; bổ sung các kiểm thử thuật toán/đồng bộ và tài liệu kiến trúc mở rộng. Audio dự phòng 8 từ mẫu được tổng hợp bằng giọng hệ thống Samantha trên máy; âm mô phỏng chung không có lời.

Các tính năng mang nhãn AI là từ điển/quy tắc cục bộ, không phải mô hình LLM thực. Điểm AI-2 không được công bố tự động. Chưa có phần tự sửa của sinh viên được ghi nhận; nhóm tiếp tục điền bảng khai báo khi thực sự sửa và kiểm chứng.

## Gói học liệu nạp sẵn (02/12/2026)

Codex soạn 6 chủ đề/bộ từ, 24 thẻ song ngữ với 48 ví dụ theo ngữ cảnh, 4 script nghe nguyên bản, 20 câu quiz bốn lựa chọn kèm lý do từng phương án, 6 bài giao/rubric và dữ liệu tiến độ demo. Ví dụ, hội thoại và giải thích tiếng Việt do AI biên soạn riêng cho dự án, không sao chép ví dụ từ từ điển. Một số IPA khó (nuance, dataset, algorithm, substantiate) được đối chiếu nguồn từ điển; không khẳng định toàn bộ học liệu được chuyên gia/người bản xứ thẩm định hoặc chứng nhận CEFR.

Nhóm cần tự đọc, sửa và kiểm chứng ngôn ngữ trước khi dùng cho lớp thật. Tất cả điểm/bài nộp mẫu mang isDemo=true. Nội dung tra ngoài qua Dictionary API là định nghĩa tiếng Anh, không phải bản dịch tiếng Việt tự động. Kiểm thử và giới hạn nằm ở docs/curriculum-verification.md.

## Chuẩn bị Mốc 1 — nhóm AI Gánh Còng Lưng (02/12/2026)

Prompt yêu cầu AI phân tích đề CSE122/BTL-07 và chuẩn bị README, proposal P1–P4/O1–O7, phân công cho NGUYỄN HOÀ ĐÔNG/PHAM XUAN PHU/NGUYEN ANH DUONG, inventory 16 màn, spec wireframe/component/prototype và thẻ LMS.

Codex soạn tài liệu, bảng phân công đề xuất, 32 thẻ công việc, 32 SVG low-fi, template issue/PR, checklist và bản nháp báo cáo. Đã đọc lại bản đề HTML do người dùng cung cấp, đối chiếu cây tệp hiện có và khởi tạo Git cục bộ. Không tạo GitHub remote, commit/PR, file Figma/Canva online, thẻ LMS hoặc video OBS trong lượt này.

Phần SV tự sửa/đã phê duyệt vẫn chưa được ghi nhận. Việc gắn tên owner là kế hoạch trách nhiệm, không phải xác nhận người đó đã tự làm nội dung. Cả ba cần review, chỉnh và ghi lại phần có thể giải thích/làm lại; bổ sung commit/frame/video thật. AI không khẳng định nguồn cite:1/cite:2 là hai tài liệu đã đọc khi chỉ có một tệp đề và brief trong chat; source-register.md phân biệt các nguồn.

Giới hạn: SVG chỉ là khung nhập vào công cụ thiết kế, chưa có Auto Layout, component instance hoặc prototype online. Hạn D0–D6 là đề xuất tương đối, không phải deadline của LMS.

## Prompt 008 — Audit và hoàn thiện tài liệu Mốc 1 (02/12/2026)

Yêu cầu gốc và phạm vi nằm ở [prompts-log.md](prompts-log.md), mục 008. AI kiểm kê cấu trúc, Git cục bộ, inventory, task, seed, các spec và báo cáo; bổ sung audit, lịch chốt 02–06/12, evidence index, mẫu review/quyết định và ma trận state. Sửa mâu thuẫn lịch D0–D6 bằng ngày nội bộ theo brief 06/12/2026, đồng bộ nguồn generator và ba định dạng task. Bổ sung Rejected đúng phạm vi từ chối gợi ý AI; không thêm trạng thái bài nộp ngoài nghiệp vụ. Cập nhật README/checklist/proposal/phân công/nguồn/bản đồ tệp/báo cáo và checker.

AI chạy kiểm tra cục bộ; kết quả và giới hạn ở [milestone-1-verification.md](milestone-1-verification.md). Chưa truy cập/xác minh GitHub, thiết kế trực tuyến hoặc LMS; chưa tạo commit/PR, không nộp báo cáo hoặc ký review thay thành viên. Biểu mẫu review và lịch phân công vẫn chờ nhóm xác nhận. Không sửa logic ứng dụng, không tạo video OBS, không tái đóng gói ZIP cũ. Chưa ghi nhận phần sinh viên tự sửa mới.

## Prompt 009 — Học video lấy cảm hứng từ Studee (02/12/2026)

AI đã đọc trực tiếp thư viện/trang video Studee bằng native Cốc Cốc, accessibility và screenshot; phân biệt quan sát được với suy luận trong [video-learning.md](video-learning.md). Không sao chép video/transcript, không liên kết tài khoản YouTube hoặc sửa dữ liệu Studee.

Phần AI sinh: màn SV mở rộng student-video, tab video trong content builder GV, 5 module ES6 video (catalog/domain/player/learning/teaching), stylesheet, migration/transaction/guard và dữ liệu 3 bài video A2/B1/B2. Script sinh slide hình chữ và giọng macOS Samantha tổng hợp qua FFmpeg; video thực MP4, không phải ghi hình người thật. Giữ 16 core; ghi V01/V02 riêng trong inventory. Không thêm tính năng AI/LLM vào video; tra từ dùng học liệu cục bộ, từ chưa biết có cách nhập nghĩa thủ công.

Đã chạy 30 test, giải mã 3 MP4, quan sát route guard/thư viện/bài học/phát slide và trạng thái lưu trên Cốc Cốc. Giới hạn UI và kết quả cuối ở [video-verification.md](video-verification.md); chưa khẳng định CRUD/tra từ/mobile/hoàn thành đã được thao tác bằng UI. Chưa có phần SV tự sửa/commit/PR/frame/OBS mới. Nhóm cần review học liệu và chạy checklist trước nghiệm thu. Prompt ghi ở mục 009 của prompts-log.md.

## Prompt 010 · 02/12/2026 · Đối chiếu trải nghiệm học tập

Codex thử tương tác Studee trên Cốc Cốc, đối chiếu với repo và chạy lại kiểm tra Mốc 1 cùng 30 test. [Bảng khảo sát và kế hoạch](studee-audit.md) ghi riêng phản hồi đã thấy và thao tác cần thử tiếp. Nhóm phụ trách xác minh luồng còn thiếu, thiết kế online và kiểm tra di động. Lượt này chỉ bổ sung tài liệu.

## Prompt 011 · 02/12/2026 · Checklist bắt đầu theo sinh viên

Codex khảo sát trực tiếp hai mục còn thiếu và cập nhật bảng Studee. Dashboard lấy trạng thái từ lịch sử đã hoàn thành theo studentId, tính mỗi kỹ năng một lần và liên kết tới bước kế tiếp. Test tự động kiểm tra 0–3 bước, hai tài khoản, dữ liệu lặp, trạng thái chờ, quiz điểm 0 và đọc lại dữ liệu. Tổng cộng 31/31 test đạt. Đã thấy checklist 3/3 trên Cốc Cốc sau tải lại. Nhóm còn cần kiểm tra thao tác trên điện thoại. Xem mục 011 trong prompts-log.md.

## Prompt 012 · 02/12/2026 · Học qua video YouTube

Codex bổ sung nhận diện link YouTube và trình phát IFrame API dùng chung giữa bản xem trước của giảng viên và trang học của sinh viên. Transcript, bản dịch, mốc câu và câu hỏi do giảng viên nhập. Tiến độ lấy từ thời gian phát và lưu qua Mock API/LocalStorage hiện có. Đã xác nhận tải và phát video mẫu trên Cốc Cốc. 33 test tự động đạt, gồm chuẩn hóa nguồn, lưu tải lại, nhảy câu và lỗi nhúng mô phỏng. Xem mục 012 trong nhật ký prompt.

## Prompt 013 · 02/12/2026 · Nghiệm thu đầu cuối trên Cốc Cốc

Codex dùng tài khoản giảng viên và sinh viên demo để kiểm chứng trực tiếp việc tạo và công bố học liệu YouTube, nhảy đến mốc câu, nhận phản hồi đúng/sai, lưu bài và tải lại. Sau tải lại giao diện hiển thị 1% đã xem, kết quả 1/1 và video phát tiếp từ mốc đã lưu 32 giây. [Nhật ký xác minh](video-verification.md). Bài thử dùng ghi chú theo mốc và nằm trong LocalStorage của bản cục bộ.

## Prompt 014 · 02/12/2026 · Nghiên cứu và kiểm kê video tương tác

Codex thao tác năm chế độ Studee trên Cốc Cốc, kiểm kê khả năng sẵn có của LinguaFlow, đối chiếu tài liệu kỹ thuật và giấy phép, đề xuất dữ liệu và tiêu chí cho P1–P6. Playwright đo ba viewport và thử lỗi tải seed. Bộ test video đạt 8/8 và toàn dự án đạt 33/33. Ảnh gốc chưa được xác minh riêng từng tấm, nhận dạng giọng và cơ chế nội bộ Studee chưa được kiểm chứng. [Thiết kế](features/video-learning.md) · [Tiến độ](features/video-learning-progress.md) · [Nguồn](research/video-learning-sources.md).

## Prompt 015 · 02/12/2026 · Video Foundation P1

Codex mở rộng module video hiện có, bổ sung chuyển câu, tự cuộn, nhập SRT/VTT và danh sách đã lưu theo tài khoản. Các test tự động đạt 34/34, Playwright xác minh luồng MP4 và biểu mẫu giảng viên với hồ sơ tạm. YouTube được kiểm tra qua adapter mô phỏng trong lượt này. Chi tiết và giới hạn trong docs/features/video-learning-progress.md.

## Prompt 016–019 · 02/12/2026 · P2 và phối hợp ChatGPT

Codex hoàn thiện tra từ video và kiểm thử bằng Playwright. Có 34 test hồi quy đạt. Nhật ký 016–019 ghi cả yêu cầu trung gian và lỗi nhập prompt. ChatGPT trên Cốc Cốc nhận mô tả hành vi, yêu cầu module thuật toán và hướng dẫn build theo P0–P6, sử dụng lựa chọn GPT-6.2 Chuyên sâu. Kết quả từ ChatGPT cần được kiểm thử trước khi tích hợp.

Cập nhật kết quả phối hợp: sau khi gửi prompt sửa, ChatGPT hiển thị “Phiên của bạn đã hết hạn”. Bấm Đăng nhập chưa khôi phục được phiên. Chưa tải được ZIP và chưa tích hợp mã do chatbot sinh. P2 cục bộ đã vượt qua kiểm thử độc lập.

## Prompt 020 · 02/12/2026 · Review và tích hợp P3 từ ChatGPT

Codex tải gói mã ChatGPT trên Cốc Cốc, đọc trước khi chạy và xác minh lại 39 test của gói. Tái sử dụng thuật toán qua module domain và viết controller tích hợp riêng cho player hiện có. Thêm kiểm tra giới hạn độ dài, chốt nháp khi đổi chế độ và chỉ báo lưu sau khi hàng đợi kết thúc. Test dự án đạt 74/74. Phần xác minh trình duyệt và giới hạn được ghi tại docs/features/video-learning-progress.md. Bản gốc được giữ trong docs/research/chatgpt-p3. P4–P5 còn chờ triển khai.

## Prompt 021 · 02/12/2026 · P3 YouTube thật và dữ liệu P3.1

Codex xác minh trực tiếp trên Cốc Cốc hai chế độ P3 và giữ nháp/điểm sau reload. ChatGPT GPT-6.2 Chuyên sâu nhận bộ quy tắc bàn giao dựa trên skill-creator, đề xuất nhiệm vụ P3.1 và tạo helper cùng test để tải. Codex rà soát, sửa các trường hiện hành khi hợp nhất, tích hợp và kiểm thử. Tổng 101 test Node đạt, các kịch bản Playwright P3.1/P3/P2 đạt. Bản gốc helper giữ trong docs/research/chatgpt-p31. Skill nội bộ trong docs/skills/linguaflow-handoff/SKILL.md là bộ chỉ dẫn ngữ cảnh cho chatbot. Studee đang lỗi mạng nên chưa xác minh lại danh mục video hiện tại. Xem docs/features/video-learning-progress.md.

## Prompt 024–028 · 02/12/2026 · Nguồn video và môi trường multi-AI

Codex ghi nhận yêu cầu suy luận Studee/YouTube, hai lần yêu cầu đọc hội thoại FreeLLMAPI và mở VS Code, câu hỏi lỗi, cùng prompt thiết lập multi-AI. Studee timeout; 14 URL được xác minh metadata YouTube, chưa đưa toàn bộ vào UI hoặc xác nhận danh mục Studee đầy đủ. Gói recorder P4.1 do ChatGPT sinh được rà soát/tích hợp; unit test tổng 164/164, mic thật chưa thử. Kilo 7.8.40 cài trong VS Code, FreeLLMAPI 0.16.57 gateway localhost và model `auto` của provider custom đã đọc/ghi tệp thử; lựa chọn cũ `openai-compatible` gây 401. Bộ cài DMG khớp digest GitHub; `codesign` vẫn báo chữ ký app không hợp lệ, cần xác minh trước khi khởi chạy lại từ Applications. Codex config checksum giữ nguyên. Tài liệu và giới hạn tại `docs/ai-development/README.md` và `MODEL-REGISTRY.md`. Đây là kiểm thử một tuyến model, không phải bằng chứng multi-agent tự động hoặc mọi model miễn phí đều hoạt động.

## Prompt trung gian 029 · 02/12/2026 · Kilo viết và Codex review code thật

Trong phạm vi yêu cầu multi-AI, Codex giao Kilo qua `auto — FreeLLMAPI` một thay đổi nhỏ: định dạng thời lượng thẻ video. Kilo tạo helper/test và sửa thư viện, tự chạy `npm test` 165/165. Codex đọc lại, bổ sung xử lý `Infinity`, chuyển test sang `node:test` và chạy lại 166/166. Đây là phần AI sinh và tích hợp có review; chưa có phần sinh viên tự sửa hay nghiệm thu UI trên Cốc Cốc. Analytics gateway chưa có dữ liệu nên chưa xác định model nền/hạn mức miễn phí. Chi tiết và việc còn lại ở `docs/ai-development/TEST-REPORT.md`, `HANDOFF.md` và mục 029 trong nhật ký prompt. Không có commit/PR hoặc khóa API được đưa vào repo.

## Prompt 030 · 02/12/2026 · Hỏi tình trạng model trong VS Code

Codex đọc lại registry và kiểm tra extension hiện có: Kilo Code 7.8.40, Claude Code và Antigravity đều xuất hiện trong VS Code. Với FreeLLMAPI, mới cấu hình custom provider trong Kilo và thử tuyến `auto`; 338 mục lấy được bằng Fetch models chưa phải model đã cài và hoạt động từng cái. Chưa xác định model nền/hạn mức miễn phí của `auto`. Lượt này chỉ kiểm tra và trả lời, không thay đổi cấu hình hoặc code. Xem mục 030 của `docs/prompts-log.md`.

## Prompt 031–032 · 03/12/2026 · Mở rộng cấu hình model và tiếp tục cài

Codex kiểm tra lại FreeLLMAPI Analytics: 14 lượt Kilo Code dùng `kilo-auto/free` thành công trước đó, khác với màn “Chưa có dữ liệu” quan sát ban đầu. Đã sao lưu cấu hình Kilo rồi thêm Nemotron 3 Ultra 550B, Qwen3.5 397B, Qwen3.8 27B và GPT-OSS 120B vào custom provider FreeLLMAPI, đặt `freellmapi/auto` làm mặc định. JSON hợp lệ, gateway cục bộ đang chạy, cấu hình Codex không đổi. Sau đó sao lưu lần nữa và bỏ provider `openai-compatible` cũ từng trả 401. Phiên nháp VS Code vẫn hiển thị provider cũ; chưa xác minh phiên mới đã nạp mặc định. Không có phần sinh viên tự sửa, commit/PR hoặc tác vụ code mới do bốn model này thực hiện. Xem mục 031–032 của nhật ký prompt.

## Prompt trung gian 033 · 03/12/2026 · Thử model kết nối

Codex gửi prompt thử không nhạy cảm “Trả lời đúng một từ: OK” trong FreeLLMAPI Playground, lần lượt chọn Nemotron 3 Ultra, Qwen3.8 27B và `auto`. Cả ba yêu cầu đều thất bại vì timeout tới upstream; tuyến `auto` đã thử AI Horde, Kilo và OVH. HTTPS trực tiếp từ máy tới Kilo, OVH và GitHub cũng timeout, còn Google trả 200; chưa đủ bằng chứng kết luận provider hỏng toàn cục. Lọc danh mục cho thấy 12 model có khả năng gọi công cụ đều qua Kilo hoặc OVH. Qwen3.5 397B và GPT-OSS 120B chưa được thử độc lập. Không có code AI sinh trong lượt thử này, không giao tác vụ mới khi model không trả lời. Tài liệu kiểm thử và registry đã được cập nhật; nhóm cần thử lại và review trước khi dùng model cho repo.

## Prompt 034 · 03/12/2026 · Tóm tắt cài đặt FreeLLMAPI

AI đọc lại tài liệu dự án và tóm tắt trạng thái cài đặt, cấu hình, kết quả kiểm thử và giới hạn cho nhóm. Lượt này chỉ trả lời câu hỏi; không cài thêm phần mềm, sửa cấu hình, tạo code, commit hoặc PR. Xem mục 034 của `docs/prompts-log.md`.

## Prompt 035 · 03/12/2026 · Ổn định gateway và tiếp tục P4.2

Codex đọc nhiệm vụ đính kèm, quy tắc repo và tài liệu chính thức. DMG v0.16.57 khớp SHA-256 release nhưng app trong DMG lẫn Applications không qua `codesign`; chưa gửi mã nguồn qua gateway hoặc đổi ứng dụng đang chạy. Gateway localhost hoạt động; log ghi timeout/ENOTFOUND tới các upstream. 14 request lịch sử đi qua `kilo-auto/free`, chưa biết model nền hay request nào thực hiện tool. Script benchmark được tạo và kiểm tra cú pháp, chưa chạy có khóa; chưa có model READY-CODING hoặc fallback chain mới. Codex tiếp tục phát triển cục bộ P4.2 phản hồi bản chép lời thủ công, nêu rõ không chấm phát âm; 4 test mới, toàn bộ Node test 170/170. Không có kiểm thử UI/mic thật, phần sinh viên tự sửa, commit hay PR. Xem mục 035 trong `docs/prompts-log.md` và `docs/ai-development/SETUP-STATUS.md`.

## Prompt 036 · 03/12/2026 · Kiểm thử giao diện P4.2

Codex kiểm thử thật trên trình duyệt in-app: câu thiếu một từ được báo 6/7 và 86%, đổi câu xóa nháp/phản hồi, reload không lưu bản chép lời, không có lỗi console. Máy chủ test được dừng. Không thử microphone thật, không gửi request có khóa qua FreeLLMAPI và không sửa mã nguồn trong lượt này. Xem mục 036 của `docs/prompts-log.md`.

## Prompt 037 · 03/12/2026 · Hỏi khả năng dùng model hỗ trợ code

AI kiểm tra cấu hình Kilo và benchmark hiện có rồi trả lời: đã cấu hình `auto` cùng 4 model ứng viên qua FreeLLMAPI, nhưng chưa có model được xác minh READY-CODING trong tình trạng chữ ký ứng dụng và mạng hiện tại. Lượt này không cài đặt hoặc sửa code. Xem mục 037 của `docs/prompts-log.md`.

## Prompt 038–039 · 03/12/2026 · Chẩn đoán và thử lại bốn model

Theo yêu cầu kiểm tra lỗi, Codex đo DNS/HTTPS trực tiếp tới Kilo, OVH và AI Horde: kết nối hoạt động lại, không có thay đổi cấu hình nên chưa xác định nguyên nhân timeout trước đó. ZIP arm64 v0.16.57 tải từ release chính thức có SHA-256 khớp công bố nhưng app bên trong vẫn không qua `codesign --verify --deep --strict`; không cài hoặc chạy bản ZIP. Prompt trung gian công khai “Reply with exactly OK.” được gửi trên Playground tới bốn model đã cấu hình; mỗi model trả `OK` một lần. Registry, benchmark và trạng thái cài đặt ghi rõ đây chỉ là kiểm thử chat, chưa xác minh streaming/tool/sửa file và chưa model nào đạt READY-CODING. Không gửi mã nguồn, dữ liệu người học hoặc mã bí mật qua model; không có code AI sinh, phần sinh viên tự sửa, commit hay PR. Nhóm cần xác minh môi trường chạy và thử tác vụ coding nhỏ trước khi giao việc. Xem mục 038–039 trong `docs/prompts-log.md`.

## Prompt 040 · 03/12/2026 · Căn bảng tài liệu ngoài dự án

AI mở tài liệu trong Cốc Cốc, chỉnh khoảng cách dọc của bảng Google Docs và kiểm tra văn bản từng ô cùng phần ngoài bảng vẫn trùng bản gốc. Bản PDF giảm từ 9 xuống 7 trang A4. Người dùng có thể xem lại chỗ ghi chú cuối bảng. Xem mục 040 trong `docs/prompts-log.md`.

## Prompt 041 · 03/12/2026 · Khôi phục bố cục bảng

AI khôi phục định dạng đoạn và bố cục bảng theo bản gốc. Chỉ thu bớt chiều cao hàng tiêu đề và hàng ghi chú. Đối chiếu văn bản và vị trí chữ trên PDF xác nhận hàng ghi chú lên cuối trang 8, các phần còn lại ở nguyên vị trí. Xem mục 041 trong `docs/prompts-log.md`.

## Prompt 042 · 03/12/2026 · Sửa khoảng trắng do ngắt trang trong Google Docs

AI chỉnh thiết lập của ba hàng hoạt động để hàng có thể tiếp tục qua ngắt trang. Xác minh PDF đã xử lý hai khoảng trắng trong ảnh và khoảng trắng tương tự trước Hoạt động 3. Đối chiếu dữ liệu xác nhận giữ nguyên nội dung và định dạng từng ô. Xem mục 042 trong `docs/prompts-log.md`.

## Prompt 043–044 · 03/12/2026 · Xây trang chủ và làm rõ tuyến model VS Code

Người dùng yêu cầu dùng các model để xây LinguaFlow trong VS Code và hỏi tiện ích ChatGPT dùng tài khoản hay FreeLLMAPI. Codex mở đúng dự án trong cửa sổ VS Code riêng, kiểm tra Kilo nhưng chưa thể giao việc: gateway localhost ngừng lắng nghe và phiên Kilo cũ còn hiển thị provider `openai-compatible`. Không khởi chạy lại app chữ ký chưa hợp lệ hoặc gửi mã nguồn qua gateway. Codex tự tạo S01 gồm chọn cấp độ A2–C1, học liệu active/published, bốn kiểu học, lộ trình, FAQ và CTA; nối module/CSS vào trang chủ. Node test 171/171 và UI trình duyệt in-app xác nhận đổi cấp độ, FAQ, liên kết đăng ký. Chưa kiểm thử Cốc Cốc/ba viewport, chưa có code từ Kilo hay các model FreeLLMAPI trong lượt này, không có sinh viên tự sửa, commit hoặc PR. Tiện ích Codex/ChatGPT dùng tài khoản ChatGPT khi đăng nhập, tách biệt provider FreeLLMAPI của Kilo; phiên đăng nhập Codex trong cửa sổ LinguaFlow chưa được xác nhận. Xem mục 043–044 của `docs/prompts-log.md`.

## Prompt 045 · 04/12/2026 · Nghiên cứu nguồn GitHub theo tính năng

Người dùng đề xuất tìm từng source public nếu việc sao chép tính năng Studee khó. Codex rà soát module video hiện có và năm repo công khai cho transcript/YouTube, phụ đề, ghi âm, lịch ôn; xác minh README và giấy phép MIT/Apache-2.0/CC0 tương ứng. Kết quả, độ phù hợp và thứ tự áp dụng được ghi trong `docs/research/github-feature-candidates.md`. Đây là nghiên cứu và đề xuất, chưa tải/cài/tích hợp mã, chưa thử repo trên trình duyệt, chưa có phần sinh viên tự sửa hoặc nghiệm thu. Xem mục 045 của `docs/prompts-log.md`.

## Prompt 046 · 04/12/2026 · Tìm và chuyển câu trong transcript

AI viết module ES6 tìm câu tiếng Anh hoặc bản dịch tiếng Việt trong transcript, đánh dấu kết quả và nối nút/Enter với `player.seek()` có sẵn. Hyperaudio Lite là nguồn tham khảo về ý tưởng điều hướng; không chép mã hoặc cài dependency vì transcript của LinguaFlow chỉ có mốc theo câu. Kiểm thử Node đạt 172/172, kiểm tra cú pháp JS đạt. Trình duyệt in-app xác nhận kết quả khớp, tua câu và trạng thái không có kết quả; tài khoản demo trong trình duyệt thử có phát video nên tiến độ thử thay đổi. Chưa thử Cốc Cốc, YouTube thật hoặc mobile trong lượt này; không có phần sinh viên tự sửa, video OBS, commit hay PR. Xem mục 046 của `docs/prompts-log.md` và chi tiết trong `docs/research/github-feature-candidates.md`.

## Prompt 047–048 · 04/12/2026 · Quan sát Studee và phân biệt giả thuyết nguồn media

Codex thao tác thật trên Cốc Cốc với bài video Studee: câu đang phát và từ được tô màu, transcript tự cuộn, bấm từ hiện IPA/nghĩa Việt/phát âm. Cách Studee lấy MP3 hoặc phụ đề ở máy chủ chưa được xác minh. Mã LinguaFlow tự viết thẻ tra từ và tô từ theo thời gian ước lượng từ mốc câu; không sao chép source bên ngoài. Cốc Cốc xác nhận lưu từ trên bài MP4 qua tải lại; Node test 173/173. Chưa có kiểm chứng timing từng từ hoặc luồng từ trên YouTube. Xem mục 047–048 của `docs/prompts-log.md`.

## Prompt 049 · 04/12/2026 · Thử nhúng link YouTube trước khi soạn bài

Codex thêm bước thử phát link YouTube trong form giảng viên mà không yêu cầu transcript/câu hỏi. Preview chỉ chạy trên trình duyệt và không lưu; URL sai dọn khung xem thử. Điều khiển theo câu được đặt khóa khi chưa có transcript. Cốc Cốc đã hiển thị player YouTube mẫu Google for Developers và trạng thái sẵn sàng; sau chỉnh sửa, `node --check` và Node test đạt 173/173. Trạng thái khóa nút chưa được kiểm tra lại trên Cốc Cốc sau lần chỉnh cuối. Chưa có bài học YouTube mới được công bố hoặc sinh viên tự sửa; không lấy MP3/phụ đề tự động, không commit/PR. Xem mục 049 của `docs/prompts-log.md`.

## Prompt 050 · 04/12/2026 · Bàn giao giao diện Studee và nghiên cứu backend video

Codex quan sát dashboard và trang Học qua video của Studee trên Cốc Cốc ở desktop/narrow viewport, thao tác filter kênh, mốc transcript và thẻ tra từ. Phần motion chỉ mô tả trạng thái quan sát; thời lượng/easing được ghi là đề xuất chứ chưa đo. Bản tham chiếu ở `docs/design/studee-ui-reference-2026-12-04.md`; bản giao việc gồm map source và tiêu chí nghiệm thu ở `docs/ai-development/UI-HANDOFF-2026-12-04.md`. Claude Code trong VS Code đã nhận nhiệm vụ viết UI review; Qoder đã nhận nhiệm vụ triển khai UI trong đúng workspace LinguaFlow, cả hai còn chạy khi cập nhật mục này. Codex cũng đối chiếu code hiện có với tài liệu chính thức YouTube và repo Hyperaudio Lite, viết `docs/research/video-backend-plan-2026-12-04.md`. Không suy diễn backend Studee, không tích hợp thư viện công khai hoặc tải âm thanh YouTube. `npm test` đạt 173/173 trước thay đổi UI từ Qoder; chưa có kiểm thử cuối hoặc backend server. Không có phần sinh viên tự sửa, OBS, commit hay PR. Xem mục 050 của `docs/prompts-log.md`.

## Prompt 051 · 04/12/2026 · Ảnh Studee cho Qoder

Codex dùng lệnh Capture screenshot trong DevTools của Cốc Cốc để lưu bốn ảnh Studee (dashboard, thư viện video, bài học desktop và khung hẹp) vào `docs/design/studee-reference-shots/`, kèm README nêu điểm đối chiếu nút, icon, bố cục, màu và giới hạn quan sát motion/font. Ảnh chỉ là tham chiếu nội bộ; không sao chép asset vào LinguaFlow. Lúc cập nhật mục này Qoder còn chạy, chỉ dẫn bổ sung chưa được gửi. Chưa có phần sinh viên tự sửa, OBS, commit hoặc PR. Xem mục 051 của `docs/prompts-log.md`.

## Prompt 051 · 04/12/2026 · Qoder triển khai UI Studee cho LinguaFlow

Qoder đọc `AGENTS.md`, bản tham chiếu Studee và handoff, sau đó chỉ sửa `js/main.js`, `js/learning/dashboard.js`, `js/learning/video.js`, `css/style.css`, `css/video.css`: shell nhóm nav + drawer backdrop/Escape/focus, dashboard checklist thật lên đầu, thư viện có resume banner/pills/thumbnail/lọc, bài học ẩn thư viện với nút quay lại và bố cục 2 cột. Giữ nguyên API, domain, seed, player, transcript và 4 chế độ luyện; không đổi selector nên browser regression cũ vẫn chạy. Review của Claude xuất hiện trong lúc làm và đã được áp dụng theo ghi chú kiểm chứng của Codex (drawer ≤1024px, hqdefault, bài tập full-width...). `npm test` 173/173, `tests/browser/video-practice.cjs` PASS, script Playwright tạm xác nhận responsive 1440/768/390, drawer + Escape/focus, theme giữ qua reload, đổi vai trò, lọc, resume/mở/quay lại, tua transcript, thẻ tra từ, reduced motion và iframe xem thử YouTube; chưa thử Cốc Cốc, YouTube thật, focus trap đầy đủ hoặc touch target. Chi tiết ở `docs/ai-development/QODER-UI-RESULT-2026-12-04.md`; không commit/PR.

## Prompt 052 · 04/12/2026 · Đối chiếu ảnh Studee, làm lại UI và trang Talk

Qoder đọc README bốn ảnh tham chiếu và ghi chú đính chính của review, sau đó chỉnh token màu sáng/tối, icon SVG, brand, topbar/sidebar, dashboard, thư viện video và bố cục bài học theo ảnh; giữ nguyên API, LocalStorage, seed, player, transcript, tiến độ và selector của test. Trang `student-talk` mới mô phỏng phòng luyện nói nhưng bị lớp phủ “Tính năng AI đang phát triển” chặn thao tác, ghi rõ chưa gửi dữ liệu giọng nói ra ngoài. `npm test` đạt 173/173; hai browser regression PASS; ảnh Playwright 1440px/390px của dashboard, thư viện, bài `?lesson=1` và Talk không tràn ngang, không lỗi console. Đã sửa nút đóng sidebar hiện sai ở desktop, viền focus quanh tiêu đề bài học, lớp phủ Talk bị đẩy xuống dưới ở mobile và tương phản nút primary ở dark mode. Chưa thử Cốc Cốc, thiết bị thật, trình đọc màn hình, focus trap đầy đủ hoặc YouTube thật; font chưa nạp ngoài và chưa xác minh khớp Studee. Không sửa mục 050–051, không commit/push. Xem mục 052 của `docs/prompts-log.md`.

## Prompt 053–054 · 04/12/2026 · Bốn trang luyện tập mới và điều hướng theo ảnh Studee

Qoder dựng thêm bốn trang sinh viên: phát âm (24 thẻ IPA, nghe mẫu, thu giọng tối đa 30 giây trong RAM, đánh dấu tự luyện, không chấm điểm), luyện đọc (bài từ transcript/quiz hiện có, tô từ khó, thẻ tra nhanh, nghe bài, câu hỏi giải thích ngay), ngữ pháp (bốn chủ điểm A2–B2 trỏ câu quiz thật, quy tắc, ví dụ, thực hành) và từ điển (Free Dictionary API, thẻ cục bộ khi lỗi, lưu `personalWords` với nghĩa tiếng Việt do người học nhập). Thư viện đọc/ngữ pháp nằm trong `js/domain/`, không tạo seed mới; câu hỏi đọc tự soạn được đánh dấu “mẫu”. Điều hướng sinh viên được nhóm lại theo ảnh: Học, Luyện tập, Luyện tập thêm (mở/đóng), Tra cứu; không tạo liên kết giả cho các màn hình chưa có. `npm test` đạt 178/178, `tests/browser/study-pages.cjs` PASS cho đánh dấu phát âm, thẻ từ, chấm đọc/ngữ pháp, lưu từ điển, offline fallback và responsive 1440/768/390; API từ điển thật trả 200 cho “evidence”. Chưa thử Cốc Cốc, microphone thật, trình đọc màn hình hoặc toàn bộ luồng trên thiết bị thật; chưa có sinh viên tự sửa, commit hoặc PR. Xem mục 053–054 của `docs/prompts-log.md`.

## Prompt 055 · 04/12/2026 · Publish link công khai

Qoder đóng gói bản tĩnh trong `dist/` (không gồm source nội bộ, test, tài liệu), kiểm tra các trang chính trên server tĩnh, sau đó tạo và publish Qoder Sites cho LinguaFlow. Site được chuyển sang chế độ public theo yêu cầu; truy cập không đăng nhập trả 200 cho trang chủ, trang phát âm và dữ liệu mock. Link: `https://linguaflow-english-pmu3yb7kk8b.qoder.website`. Đây là nguyên mẫu frontend dùng LocalStorage và tài khoản demo, không có backend/xác thực thật; không commit/push source. Xem mục 055 của `docs/prompts-log.md`.

## Prompt 056 · 04/12/2026 · Đóng gói source ZIP

Qoder đóng gói source LinguaFlow thành `deliverables/LinguaFlow-Source-2026-12-04.zip` (242 file, khoảng 3,5 MB, tên file UTF-8). Gồm mã nguồn, trang, CSS/JS, assets, test, script và tài liệu; loại `.git`, `node_modules`, `dist/`, ZIP cũ, biến môi trường và descriptor Qoder nội bộ. ZIP qua `unzip -t`; không commit/push. Xem mục 056 của `docs/prompts-log.md`.

## Prompt 057 · 04/12/2026 · Kiểm chứng độc lập sau Qoder

Codex kiểm tra Qoder và các file hiện tại, tránh giao trùng nhiệm vụ đối chiếu bốn ảnh Studee đã ghi ở mục 052. Chạy lại npm test đạt 178/178; study-pages và video-practice-integrity đều PASS trên Chromium tự động. Đã kiểm tra lưu trạng thái/reload, đọc/ngữ pháp/từ điển, offline fallback, responsive 1440/768/390 và tính idempotent khi lưu bài video. Không sửa code, không commit/push/publish; chưa kiểm thử lại Cốc Cốc, microphone hoặc phát YouTube thật. Các mục 051 bị trùng số do ghi đồng thời, được giữ nguyên với tiêu đề riêng để bảo toàn lịch sử. Xem mục 057 của docs/prompts-log.md.

## Prompt 058 · Kiểm thử thật Cốc Cốc và chuẩn bị giao Qoder

Codex xác nhận YouTube thật phát và tua câu; microphone được cấp quyền một lần, tạo bản thu 5 giây và có trình nghe lại. Chưa xác nhận chất lượng âm thanh/giới hạn 30 giây. Đối chiếu live Studee cho thấy player LinguaFlow hẹp hơn, controls và công cụ transcript chiếm nhiều chiều cao; bài YouTube kỹ thuật có transcript không khớp video. Brief đã lưu tại docs/ai-development/COCCOC-VIDEO-FOLLOWUP-2026-12-04.md. Qoder UI không nhận gửi ổn định nên chưa xác nhận giao thành công, chưa có sửa code. Chi tiết và giới hạn ở nhật ký 058; không commit/push/publish.

## Prompt 057 · 04/12/2026 · Xuất ảnh prompt đầu

Qoder lấy lại bảy ảnh đính kèm prompt đầu từ kho tạm phiên chat, đối chiếu đúng bảy kích thước gốc, xuất thành thư mục `deliverables/Anh-prompt-dau-2026-12-04/` theo thứ tự 01–07 và đóng gói `Anh-prompt-dau-2026-12-04.zip` (~5,7 MB). Ảnh giữ nguyên nội dung; ZIP qua `unzip -t`; không commit/push. Xem mục 057 của `docs/prompts-log.md`.

## Prompt 059 · 04/12/2026 · Xuất lại ảnh prompt đầu

Theo trạng thái hiển thị trong Qoder, bảy ảnh ban đầu đã được xuất theo thứ tự và đóng thành ZIP ~5,7 MB; Qoder báo ZIP toàn vẹn. Lượt ghi này chưa mở/kiểm tra ZIP độc lập. Xem mục 059 của `docs/prompts-log.md`.

## Prompt 060 · 04/12/2026 · Nguồn học liệu và dữ liệu trang cho Qoder

Codex kiểm kê seed DB (6 users, 6 topics, 6 vocab sets, 24 flashcards, 4 listening lessons, 4 quizzes, 6 assignments, 6 submissions, 8 quiz results, 14 progress logs, 3 video lessons, 5 recommendation records) và snapshot tham khảo riêng (19 kênh/114 tựa video bên thứ ba). Tạo bản đồ module/học liệu/giới hạn và thư mục 19 ảnh Studee có README; ảnh 01 và 02 trùng SHA-256. Brief lưu ở `docs/ai-development/LEARNING-CONTENT-AND-PAGE-MAP-2026-12-04.md`. Lần thao tác đầu Qoder báo `noWindowsAvailable`/`elementHasNoFrame`; sau yêu cầu thử lại, brief đã được gửi thành task mới và Qoder bắt đầu rà repo. Chưa có kết quả UI/kiểm thử. Không commit/push/publish. Cần nhóm rà nội dung Anh/IPA/đáp án và quyền nguồn trước khi đưa ra ngoài. Xem mục 060–061 của `docs/prompts-log.md`.

## Prompt 061 · 04/12/2026 · Gửi lại brief nguồn cho Qoder

Mở lại Qoder, chọn workspace LinguaFlow và gửi brief cùng đường dẫn tới dữ liệu và 19 ảnh đã map. Task “Nhận brief LinguaFlow UI” được tạo, Qoder xác nhận đang đọc AGENTS.md/brief và rà các trang. Task vẫn đang chạy nên chưa ghi nhận sửa UI hay kiểm thử. Xem mục 061 của `docs/prompts-log.md`.

## Prompt 062 · 04/12/2026 · Đọc trang giới thiệu Studee

Codex đã đọc trang About, trọng tâm mục 4: Studee tự giới thiệu ba nhóm giải pháp cho người học, giáo viên/đơn vị đào tạo và tổ chức giáo dục; định hướng kết nối AI, dữ liệu và LMS. Đây là tóm tắt tuyên bố trên website, chưa xác minh độc lập. Xem mục 062 của `docs/prompts-log.md`.

## Prompt 063 · 04/12/2026 · Mục 6 và hình minh họa Studee

Đã đọc mục 6: Studee nêu AI-First/giáo dục dựa trên dữ liệu, kết nối AI–LMS–Data, và đo lường/tối ưu quá trình học. Tên hình là `6-studee-he-sinh-thai-giao-duc-ai.png`, nhưng công cụ không tải/render được ảnh nên chưa xác nhận nội dung trực quan. Xem mục 063 của `docs/prompts-log.md`.

## Prompt 064 · 04/12/2026 · Hoàn thiện UI học tập theo brief

Qoder hoàn thiện bốn màn còn lệch ảnh: thư viện/màn luyện Talk từ chủ đề và thẻ có sẵn, tổng quan và lọc nhóm âm cho phát âm, danh sách và bài gần nhất cho luyện nghe, hero/hướng dẫn/đồng hồ ước tính cho luyện đề. Bổ sung `study.css` còn thiếu ở trang nghe và quiz; đồng bộ `db.json` gốc do thiếu `videoRecommendations`. Không sửa dashboard/video/đọc/ngữ pháp/từ điển. `npm test` đạt 178/178; Playwright Chromium bốn trang ở 1440/768/390 không tràn ngang, không lỗi console; các luồng mở/nộp bài lưu đúng vào LocalStorage kiểm thử. Chưa xác nhận âm thanh thật, micro/AI thật, Cốc Cốc/Safari/Firefox; `dist/` chưa dựng lại; không commit/push/publish. Chi tiết ở `docs/ai-development/QODER-LEARNING-UI-RESULT-2026-12-04.md` và mục 064 của `docs/prompts-log.md`.

## Prompt 065 · 04/12/2026 · Rà 16 màn và nối luồng phản hồi

Qoder rà 16 màn cốt lõi theo `docs/screen-list.md` và xác nhận cả 16 tệp đều render được. Luồng nộp–chấm–phản hồi vốn đã hoạt động nhưng thiếu điểm vào: dashboard sinh viên không hiển thị bài đã nộp/phản hồi, dashboard giảng viên không hiển thị bài chờ chấm. Đã thêm hai khối này cùng liên kết trực tiếp; sửa tràn mobile 17px do nhãn `.sr-only` bị quy tắc `.toolbar > *` ép rộng ở bốn màn giảng viên/admin và tràn 9px ở trang chủ khách. `npm test` đạt 178/178; Playwright 16 màn × 1440/390 có 0 lỗi console, 0 tràn ngang; kiểm tra thật trong trình duyệt: giảng viên chấm 8.5 cho bài 806, sinh viên 1 thấy đúng điểm/phản hồi khi mở lại. Điểm kiểm thử chỉ nằm trong LocalStorage của trình duyệt test. Chưa kiểm tra Cốc Cốc/Safari/Firefox, thiết bị thật, AI/micro thật; `dist/` chưa dựng lại; C04/state gallery/Figma/OBS còn thiếu. Không commit/push/publish. Xem mục 065 của `docs/prompts-log.md`.

## Prompt 066 · 04/12/2026 · Stack và điều kiện đổi công nghệ

Qoder rà stack hiện tại và ghi rõ trong README: HTML/CSS native, JavaScript ES module, JSON + Mock API + LocalStorage, Web Speech, Free Dictionary API tùy chọn, Node test và Playwright; không có dependency npm lúc chạy, không cần build. Quyết định giữ stack vì phù hợp static hosting, đa trang, nhóm ba người cần đọc/sửa/giải thích và không làm gián đoạn dữ liệu/role guard. README nêu điều kiện chỉ nên đổi (backend/xác thực thật, đồng bộ đa thiết bị, lưu tệp, AI thật, quy mô lớn), ràng buộc bảo toàn khóa LocalStorage/schema/ID/route/quy tắc chấm, cách chạy và kiểm chứng. Không sửa mã nguồn, dữ liệu hay dependency; `npm test` đạt 178/178. Chưa thử stack thay thế, chưa kiểm tra hosting ngoài, `dist/` chưa dựng lại; không commit/push/publish. Xem mục 066 của `docs/prompts-log.md`.

## Prompt 067 · 04/12/2026 · Bảo toàn dữ liệu sau kiểm thử quiz

Đối chiếu seed và LocalStorage của Codex/Cốc Cốc: cả hai origin chỉ có bản ghi quiz đúng như seed. `localhost:5179` giữ DB cũ 6 kết quả (đã có 10/10 từ trước), `127.0.0.1:5179` giữ 8 kết quả hiện tại; không có bản ghi test 04/12. Bản ghi 10/10 id 608 là dữ liệu demo có sẵn, không phải kết quả test. Chạy lại luồng quiz trong context Playwright cách ly: nộp 10/10 tạo tạm id 609 (8 → 9 kết quả), đóng context rồi mở context mới thì trở lại đúng 8 kết quả seed, không còn id 609. Đã xóa bản sao profile và script/ảnh tạm, dừng server cổng 5179; SHA-256 `db.json`/`assets/data/db.json` và `assets/data/localstorage.seed.json` không đổi, số bản ghi seed giữ nguyên. Không commit/push/publish. Xem mục 067 của `docs/prompts-log.md`.

## Prompt 068 · 04/12/2026 · C04 Not found và C08 state gallery

Qoder dựng `404.html` dùng guest shell, không lộ dữ liệu nội bộ, CTA về trang chủ và mở đúng dashboard theo session; dựng `pages/state-gallery.html` design-only với 9 trạng thái Loading/Empty/Success/Error/Pending/Rejected/Completed/Archived/Disabled, trong đó Pending/Completed dùng submission seed, Rejected chỉ minh họa panel AI C09. Nối dispatch trong `guest.js`, thêm CSS responsive và test Node/Playwright. `npm test` đạt **181/181**; Playwright 1440/390 cho cả hai trang có 0 lỗi console, 0 tràn ngang; CTA đăng nhập demo trên 404 mở được hộp thoại; gallery đủ 9 thẻ; nút demo chỉ phát toast và không làm đổi revision/số bản ghi LocalStorage. Giới hạn: custom 404 phụ thuộc hosting, chưa kiểm tra Cốc Cốc/Safari/Firefox/thiết bị thật, chưa có frame Figma/OBS, `dist/` chưa dựng lại. Không commit/push/publish. Xem mục 068 của `docs/prompts-log.md`.

## Prompt 069–075 — Thư viện video theo kênh và giao diện quản lý nguồn (04–05/12/2026)

- **AI đã sinh/sửa:** `js/learning/video.js` và `css/video.css` chuyển danh mục tham khảo thành hàng carousel theo channel, thẻ 16:9 có tiêu đề/kênh/thời lượng, nút hover/focus “+ Thêm vào LinguaFlow”, nút cuộn “Xem tất cả” và hộp thoại nhập URL. `js/ui.js` cho phép đặt nhãn nút xác nhận modal. Theo chỉ dẫn nối backend sẵn có, `js/api.js` khởi tạo thêm `personalVideoLibrary`; URL YouTube hợp lệ được lưu qua Mock API/LocalStorage riêng theo tài khoản trên thiết bị này và hiện trong danh sách. Mở YouTube hoạt động. Phân tích phụ đề và chia sẻ từ YouTube chưa nối, khi bấm sẽ báo “Tính năng đang phát triển”. Bài học đã công bố và tiến độ tiếp tục qua Mock API hiện có.
- **Ảnh bìa:** chỉ dựng được thumbnail YouTube thật khi bản ghi có URL chứa ID video. Snapshot có 114 tiêu đề; đã xác minh và bổ sung URL/thumbnail cho 9 video (6 BBC, một English with Lucy, một TED-Ed, một LEMMiNO). Các thẻ còn lại báo thiếu URL/ảnh bìa thật, không dựng ID. Không tự tạo ID và không dùng ảnh/logos Studee làm asset.
- **Kiểm chứng đã chạy:** `node --check js/learning/video.js`, `node --check js/api.js`, `node --check js/ui.js` đạt; `npm test` đạt 181/181; một lần lưu kho video Mock API trong LocalStorage cách ly đạt. Máy chủ HTTP cổng 5179 bị hệ điều hành từ chối bind (`PermissionError`), nên chưa kiểm tra thao tác giao diện thật/Playwright cho thay đổi này.
- **Nhóm cần tự kiểm chứng/chỉnh sửa:** trong 114 video tham khảo, hiện có 9 URL/ID đã xác minh để tải thumbnail thật; cần bổ sung URL cho các thẻ còn thiếu. Rà tên/thời lượng/kênh theo nguồn; kiểm tra hover/focus/mobile và hộp thoại trong trình duyệt nhóm. Kho mới chỉ là Mock API/LocalStorage, chưa phải backend máy chủ; chưa có phân tích phụ đề/AI. Chưa commit/push/publish.
- **Cập nhật theo Prompt 074:** thư viện Studee đang đăng nhập có nút “Thêm vào Studee” trên từng thẻ. Trong LinguaFlow, hộp thoại đã điền sẵn URL khi bản ghi catalog có URL; snapshot hiện có 9/114 URL. Chưa thu thập URL ẩn cho các video còn lại và không bấm nút trên tài khoản Studee vì có thể làm thay đổi thư viện người dùng.
- **Cập nhật theo Prompt 075:** brief trang kiểm soát nguồn học liệu đã soạn bằng tiếng Việt cho Qoder, gồm quản lý kênh/video, lọc, sửa, bật/tắt và xác nhận xóa; dùng URL/thumbnail đã xác minh; nối Mock API nếu phù hợp và báo tính năng đang phát triển khi chưa có backend. Thao tác nhập/gửi task thất bại do Qoder trả `noWindowsAvailable` và phần tử UI hết hiệu lực; chưa xác nhận Qoder nhận nhiệm vụ, không có code được sửa trong lượt này. Nhóm cần mở lại Qoder và gửi brief.
- **Giới hạn thao tác Studee:** đã mở hộp thoại có URL điền sẵn và bấm thêm; Studee sau đó hiện trang trống, nên không xác minh được kết quả thêm vào thư viện.
- Chi tiết các prompt và giới hạn ở [mục 069–075 của nhật ký](prompts-log.md).

## Prompt 076 · 05/12/2026 · Thử lại giao việc trang nguồn học liệu

Đã gửi brief tiếng Việt qua Qoder Coding vào workspace LinguaFlow và xác nhận task “Quản lý nguồn video YouTube” được tạo. Qoder đọc quy tắc, khảo sát dự án rồi tạo thay đổi nháp ở `js/domain/video-sources.js` (+196), `js/api.js` (+16), `js/domain/video.js` (+3). Task dừng ở trạng thái Failed do Qoder báo tài khoản hết Credits. Chưa có trang quản lý hoàn chỉnh, chưa kiểm tra thay đổi có được ghi vào workspace hay chưa và chưa chạy kiểm tra. Cần tiếp tục task sau khi xử lý hạn mức Credits, xem diff trước khi sửa tiếp. Chi tiết: [mục 076 của nhật ký](prompts-log.md).

- **Cập nhật Prompt 075:** đã thử lại trong Qoder; task được gửi nhưng dừng vì hết Credits. Thay đổi nháp ba file đang hiện trong Qoder; chưa xác nhận trạng thái lưu workspace, chưa hoàn tất trang nguồn. Xem Prompt 076.

## Prompt 077 · 05/12/2026 · Chọn model và yêu cầu Qoder chạy tiếp

Đã mở task Qoder cũ và chọn model Efficient (0.1×) để tiết kiệm Credits. Task vẫn Failed do “Credits exhausted”; giao diện cho thấy Plan Credits 0/300, Add-on Credits còn 100, nhưng nút gửi bị vô hiệu hóa. Không dùng “Edit and resend” vì Qoder cảnh báo thao tác này sẽ hoàn tác thay đổi nháp của lượt trước. Không có lượt chạy tiếp theo, ba file nháp được giữ nguyên và chưa xác nhận lưu vào workspace. Cần xử lý lý do hạn mức trước khi giao Qoder chạy lại. Chi tiết: [mục 077 của nhật ký](prompts-log.md).

## Prompt 078 · 05/12/2026 · Qoder chạy lại task nguồn video

Người dùng xác nhận đã khởi chạy lại task Qoder “Quản lý nguồn video YouTube”. Quan sát giao diện lúc 09:18:21 +0700: task đang chạy, brief tiếng Việt hiển thị đúng dấu; Qoder chuyển sang viết module giao diện sau các thay đổi domain/Mock API, với 2 file và +224/-2 ở lượt hiện tại. Chưa có trang quản lý/điều hướng hoàn tất, chưa xác nhận ghi vào workspace và chưa có kiểm thử trong lượt đang chạy. Cần đợi Qoder hoàn tất, rà diff và kiểm tra phù hợp; chưa commit/push/publish. Chi tiết: [mục 078 của nhật ký](prompts-log.md).

## Prompt 079 · 05/12/2026 · Qoder hoàn thành trang Nguồn học liệu (V03)

Task Qoder đã chạy xong và ghi vào workspace. Trang mới `pages/content-sources.html` (module `js/modules/content-sources.js`, CSS `css/sources.css`, nghiệp vụ thuần `js/domain/content-sources.js`) cho quản trị/giảng viên xem kênh và video theo kênh, tìm kiếm, ba bộ lọc, thống kê, bật/tắt, thêm/sửa kênh hoặc URL, ẩn/hiện video, xác nhận trước khi xóa, xem trước nhúng thật; các chức năng chưa có backend hiện toast “Tính năng đang phát triển” và nút disabled, không giả vờ lưu. Cách tích hợp là lớp phủ: `assets/data/db.json`/`db.json` không đổi, `js/api.js` thêm `contentSources`/`contentSourceItems` seeded idempotent từ snapshot đã xác minh, `js/learning/video.js` áp `applySourcePolicy` nên kênh tắt/video ẩn mất khỏi carousel “Khám phá video” của sinh viên. Bảo toàn yêu cầu liêm chính dữ liệu: thumbnail `i.ytimg.com` chỉ dựng khi bản ghi có ID YouTube (9/114), còn lại là placeholder “Chưa xác minh URL”; không tạo URL/ID mới; mọi bản ghi mang badge “Dữ liệu demo”. `js/main.js` hỗ trợ `data-role="admin teacher"` cho màn dùng chung và giữ nguyên hành vi 16 màn core; điều hướng đã nối ở nhóm Học liệu (giảng viên) và Cấu hình (quản trị). Kiểm chứng thật: `npm test` **190/190** (thêm 9 unit test), 0 lỗi/0 cảnh báo console, luồng tắt→học sinh mất kênh→bật lại, validate thêm nguồn (sai URL/trùng/hợp lệ), xác nhận xóa, trạng thái loading/empty/error/disabled, responsive 1440/768/390 không tràn ngang, dark mode theo token; LocalStorage khôi phục đúng 19 nguồn/114 mục sau test. Giới hạn: chưa có YouTube Data API/backend nên đồng bộ kênh và phân tích phụ đề chưa làm được; hàng “Đề xuất cho bạn” của Studee chưa được quản lý; `dist/` chưa dựng lại; Playwright chưa cài nên không chạy được test browser; chưa kiểm tra Cốc Cốc/Safari/Firefox/thiết bị thật; chưa có frame Figma, link review và video OBS cho V03; đã đăng V03 trong `docs/screen-list.md` nhưng 16 màn core không đổi. Không commit/push/publish. Chi tiết: [mục 079 của nhật ký](prompts-log.md).

- **Cập nhật Prompt 076–078:** ba file nháp trước đó (`js/domain/video-sources.js`, `js/domain/video.js`, `js/api.js`) chưa từng được ghi vào workspace — rà bằng `grep`/`ls` đầu phiên cho thấy không tồn tại; triển khai thật nằm ở `js/domain/content-sources.js` và các file ở mục 079. Trang quản lý và điều hướng đã hoàn tất, không còn trạng thái dở dang.

## Prompt 080 · 05/12/2026 · Sao chép URL từ Studee

Đã rà dữ liệu nguồn hiện có: LinguaFlow đang lưu 19 channel URL và 114 mục video; 9 video có URL YouTube, 105 mục thiếu. Đã thử truy cập thư viện Studee nhưng phiên này không có quyền điều khiển trình duyệt cục bộ và web lookup không truy cập được trang `/practice/video`. Không tự tạo hoặc suy đoán URL, không thay đổi dữ liệu catalog. Cần mở/kết nối lại trình duyệt Studee đã đăng nhập để sao chép URL thật, tránh nhấn xác nhận thêm video vào thư viện cá nhân. Chi tiết: [mục 080 của nhật ký](prompts-log.md).

## Prompt 081 · Backend cục bộ cho Học qua video

- **AI sinh/sửa:** Node core HTTP server `server.js` với health, sync và xóa video cá nhân; JSON local có version, ghi tệp atomic, validation/giới hạn payload. `js/services/video-backend.js` gộp LocalStorage hiện có lên server và hydrate dữ liệu trả về. `js/learning/video.js` đồng bộ thư viện và tiến độ, báo trạng thái server/fallback; `js/api.js` có natural key cho kho thư viện; `package.json` chạy server cùng website. README và `docs/video-backend.md` có cách chạy và giới hạn. Qoder chưa nhận được brief review vì giao diện gửi task lỗi; không ghi nhận code do Qoder làm.
- **Kiểm chứng:** `node --check` bốn file server/adapter/module/API đạt. Bind HTTP loopback bị sandbox từ chối `EPERM`, nên chưa chạy integration/browser flow; chưa chạy bộ test.
- **Sinh viên cần rà/sửa:** thử `npm start`, thêm video, lưu tiến độ, tải lại và kiểm tra JSON/fallback; mời Qoder review độc lập khi giao diện hoạt động. Giới hạn: chỉ loopback, userId do client gửi, không có server auth/role enforcement, không phù hợp public/multi-device qua mạng; phân tích phụ đề/AI chưa triển khai. Không commit/push/publish. Chi tiết: [mục 081](prompts-log.md).

## Prompt 082 · 05/12/2026 · Sửa luồng vào bài học và thêm dịch Anh–Việt

Codex sửa `js/learning/video.js` để khi chọn “Xem tiếp” hoặc “Bắt đầu học”, thư viện/khám phá biến mất, màn học hiện ngay và trang cuộn tới tiêu đề bài; nút quay lại vẫn về thư viện. Bổ sung `js/translation-api.js` dùng MyMemory và nút “Dịch Việt” trong thẻ từ video. Dịch chỉ điền gợi ý, người học rà ngữ cảnh rồi tự lưu. Tính năng hiện nối API dịch trực tiếp, chưa có dịch vụ backend/proxy cho API này; giới hạn/quota và độ chính xác cần kiểm tra. Chưa chạy test hoặc browser trong mục này. Xem [mục 082 của nhật ký](prompts-log.md).

## Prompt 083 · 05/12/2026 · Tinh gọn trang học video theo ảnh Studee

Codex điều chỉnh `css/video.css`, `js/learning/video.js`, `js/learning/video-practice.js`: player bên trái, vùng luyện bên phải; transcript có vùng cuộn riêng; các mục từ đã lưu và kiểm tra hiểu được thu gọn. Bổ sung tab Trò chuyện chỉ để minh họa và hiện thông báo đang phát triển. `node --check` đạt cho bốn file JavaScript liên quan. Chưa chạy test hoặc đối chiếu trực quan trên trình duyệt/responsive. Xem [mục 083 của nhật ký](prompts-log.md).

## Prompt 084 · 05/12/2026 · Dựng và triển khai Site LinguaFlow

Theo yêu cầu dùng Sites, Codex tạo một Site private riêng và sao chép giao diện/tính năng frontend sẵn có của LinguaFlow vào `sites/linguaflow-study/`, thêm cấu hình để build static. `npm run build` thành công; preview local mở được trang chủ và cây truy cập cho thấy nội dung LinguaFlow. Sites helper triển khai thành công tại [LinguaFlow — Học tiếng Anh](https://linguaflow-study.glotech-4369.chatgpt.site). Cấu hình Site chỉ cho chủ sở hữu truy cập; kiểm tra URL từ xa dừng ở màn chọn tài khoản ChatGPT nên chưa xác nhận nội dung sau đăng nhập. Qoder không được sử dụng. Backend Node và đồng bộ video qua máy chủ không chạy trên static hosting; giao diện giữ Mock API/LocalStorage hiện hữu. Chưa kiểm tra toàn bộ role, màn hình hoặc responsive trên bản hosted. Chi tiết và giới hạn: [mục 084 của nhật ký](prompts-log.md).

## Prompt 085 · 05/12/2026 · Tích hợp source thành viên

Đã tích hợp source SPA thành viên từ `btlweb-main.zip` thành khu vực mở rộng V04 cho sinh viên. Module có onboarding/placement, dashboard, lộ trình, 4 kỹ năng, công cụ học, hội thoại mô phỏng, phần thưởng và hồ sơ; điều hướng vào/ra nối với dashboard hiện tại. Bridge yêu cầu phiên sinh viên hợp lệ, khởi tạo theo tên/CEFR tài khoản đang dùng; dữ liệu tiến độ riêng theo user trong LocalStorage, chưa nối Mock API/backend chung. Giữ nguyên 16 màn lõi và nội dung source/tài liệu. Sửa tương phản thanh tiêu đề theo theme. Không dùng Qoder. `npm test`: 190/190; `node --check` cho JS module/bridge đạt; Site build thành công, triển khai Site private thành công và trình duyệt đã mở được module bằng tài khoản demo sinh viên. Tác giả source và nội dung ngữ liệu cần thành viên xác nhận; AI trong source mô phỏng. Site vẫn owner-only. Xem [mục 085 của nhật ký](prompts-log.md).

## Prompt 086–088 · Hợp nhất hai bản LinguaFlow và bỏ chọn độ tuổi

Codex dùng token màu kem, xanh ngọc, kiểu chữ và ảnh Lumi từ source thành viên cho giao diện chung. Đưa lộ trình, lịch học, luyện nói, luyện viết, luyện đề, phòng tự học và phần thưởng vào điều hướng sinh viên. Nhập 24 thẻ, 3 bài đọc và 2 bài nghe mẫu vào Mock API. Ghi các lượt luyện mới vào nhật ký chung. XP và hồ sơ tự học tiếp tục lưu trên thiết bị. Bỏ lựa chọn tuổi khỏi thiết lập, hồ sơ và trang mở đầu của module. Build Site và 190/190 kiểm thử thành công. Trình duyệt xác nhận giao diện tổng quan sinh viên, học liệu xuất hiện trong danh mục và màn thiết lập không còn chọn tuổi. Cần rà các vai trò và kích thước màn hình, chạy luồng hoàn tất bài tự học để đối chiếu nhật ký, và duyệt học liệu trước khi dùng cho lớp. Xem [nhật ký prompt](prompts-log.md).

### Prompt 089 · Chặng backend đầu tiên
AI rà soát ZIP, lập kế hoạch tám hạng mục, nối feed YouTube công khai và sửa tính nguyên vẹn khi ghi dữ liệu video. HTTP thật đọc được 15 video BBC và avatar; bộ test đạt 191/191. Thay đổi ở workspace local, chưa nghiệm thu trên trình duyệt hoặc nhiều thiết bị. Chi tiết trong [kế hoạch backend](backend-roadmap.md) và [prompt 089](prompts-log.md#prompt-089).

### Prompt 090 · Tài khoản và kho kênh dùng chung
AI tích hợp SQLite, mật khẩu scrypt, cookie phiên, kiểm tra chủ sở hữu và quyền API; chạy 192 test Node cùng kịch bản Chromium đăng nhập bằng hai hồ sơ độc lập. Giảng viên duyệt kênh thật và sinh viên thấy 15 video sau khi mở lại thư viện. Chưa kiểm tra trên hai máy vật lý hoặc triển khai lên host công khai.

### Prompt 091 · Làm lại giao diện, gamification và motion UI

AI rà soát toàn bộ 24 trang MPA, SPA tự học, 10 thực thể Mock API và các luồng guest/sinh viên/giảng viên/quản trị; lập báo cáo hiện trạng và danh sách rủi ro trước khi sửa. Lớp giao diện mới `css/linguaflow-ui.css` nạp sau CSS từng màn, dùng token kem – ngọc lục bảo – san hô – vàng – tím, hệ nút Primary/Secondary/Soft/Danger/Disabled, badge/progress/input/table/dialog/toast và trạng thái loading/empty/success/error. Shell có sidebar nhóm điều hướng, drawer mobile, topbar kính mờ, thẻ tài khoản cấp độ/XP/streak; chip XP/streak cập nhật ngay sau lượt lưu. Thêm popover tra nhanh nghĩa tiếng Việt + IPA cho transcript/đoạn đọc, toast phân loại, rung form thiếu dữ liệu, motion lật thẻ/nhún/confetti nhỏ có `prefers-reduced-motion`. Sửa lệch dark mode ở thẻ bài thi/video/talk, hero giảng viên/quản trị và sidebar SPA tự học bị thanh ngữ cảnh che. Không đổi route, ID, API/service, event handler, schema hay logic nghiệp vụ.

- **Minh chứng:** `npm test` 192/192; `node --check` toàn bộ JS đã sửa; CSS cân bằng 384/384 ngoặc; Chromium headless 159 chụp 26 ảnh tại 1440/768/390/320 px, sáng/tối, gồm dashboard, flashcard, quiz có giải thích, đọc + popover, video, talk, nghe, từ điển, nguồn học liệu, giảng viên, quản trị, state gallery, đăng ký lỗi, drawer mobile và SPA tự học. Kiểm tra DOM: 13 kịch bản không tràn ngang; toast lỗi khi nộp quiz thiếu câu; XP 210 → 220 ngay sau đánh giá thẻ; popover hiện đúng nghĩa/IPA; tiêu đề hero giảng viên đủ tương phản.
- **Giới hạn:** chưa thử thiết bị thật/Safari/Firefox/Cốc Cốc; chưa đăng nhập backend dùng chung bằng tài khoản thật để đối chiếu XP/streak; lỗi 501 POST trên server tĩnh là do trang video gọi backend, không phải lỗi UI; chưa dựng lại `dist/` hoặc build/deploy Site tĩnh; chưa quay OBS/Figma. Không commit/push/publish.
- Chi tiết: [mục 091 của nhật ký](prompts-log.md#prompt-091).

### Prompt 092
AI nối kho coursework SQLite với các màn học liệu, giao bài, nộp và chấm hiện có. Bộ test cũ 192/192 đạt; thêm kịch bản hai phiên Chromium. Phần kiểm tra đủ tất cả loại học liệu và dữ liệu đầu vào còn cần hoàn thiện trước nghiệm thu.

### Prompt 093 · Báo cáo Mốc 1
AI soạn báo cáo đầy đủ theo thông báo LMS người dùng cung cấp, cập nhật hạn 23:59 06/12/2026 và đối chiếu tài liệu cục bộ. Kiểm tra cấu trúc Mốc 1 đạt. Nhóm cần duyệt nội dung và hoàn tất các link, nhánh và bảng việc trên hệ thống ngoài.
### Prompt 094 · Kho GitHub Public và tài liệu Mốc 1

AI tạo kho `dong1729/cse122-linguaflow-ai-ganh-cong-lung` ở chế độ Public, đăng năm tệp bắt buộc trên nhánh `main`, tạo `dev` và đọc lại từng tệp cùng hai nhánh bằng công cụ GitHub. Link minh chứng là `https://github.com/dong1729/cse122-linguaflow-ai-ganh-cong-lung/blob/main/docs/screen-list.md`. Bước tải cả thư mục bị auto-review từ chối do phạm vi công khai quá rộng; mã nguồn, nhật ký và báo cáo AI chưa được đăng. Nhóm vẫn cần duyệt nội dung, bổ sung link thiết kế và thực hiện các thao tác LMS. Xem [Prompt 094](prompts-log.md#prompt-094).
### Prompt 095 · Hướng dẫn báo cáo Mốc 1 trên LMS

AI đối chiếu biểu mẫu LMS người dùng chụp với bộ tài liệu và link GitHub Public đã kiểm chứng, soạn nội dung báo cáo phản ánh đúng các phần đã xong và còn thiếu. Không thao tác nộp biểu mẫu hay tự nhận đã có Figma/Canva, bảng công việc LMS. Xem [Prompt 095](prompts-log.md#prompt-095).
### Prompt 096 · Hướng dẫn mục Đề tài của nhóm

AI dựa trên ảnh biểu mẫu do người dùng cung cấp để hướng dẫn điền link GitHub đã xác nhận và báo rõ link thiết kế/demo còn thiếu. Không nhập hay lưu biểu mẫu thay nhóm. Xem [Prompt 096](prompts-log.md#prompt-096).
### Prompt 097 · Tin nhắn báo cáo sản phẩm BTL hiện tại

AI soạn bản nháp tin nhắn để sinh viên gửi giảng viên, dựa trên trạng thái kho GitHub và tài liệu đã kiểm chứng. Không gửi thay nhóm, không nhận bản demo hay mã nguồn đã công khai. Xem [Prompt 097](prompts-log.md#prompt-097).
### Prompt 098 · Rút gọn tin nhắn gửi sản phẩm

AI sửa bản nháp theo yêu cầu: chỉ nêu sản phẩm và link minh chứng đã xác nhận. Chưa gửi thay sinh viên. Xem [Prompt 098](prompts-log.md#prompt-098).

### Prompt 099 · PDF thuyết minh đề tài LinguaFlow

AI tham khảo trang giới thiệu chính thức của Studee và đối chiếu đề cương, danh sách màn hình cùng mã nguồn LinguaFlow. Tạo [PDF bốn trang](../output/pdf/linguaflow-de-xuat-de-tai-giang-vien.pdf) để trình bày vấn đề, giá trị cho giảng viên/sinh viên, năm bước học tham khảo, phần đã có, giới hạn và lộ trình. Một ảnh Studee do người dùng cung cấp được ghi nguồn rõ; phần AI thực tế và triển khai công khai không được nhận là đã hoàn tất. `npm test` đạt 192/192, PDF được render kiểm tra bốn trang. Nhóm cần rà nội dung và tự nộp. Xem [Prompt 099](prompts-log.md#prompt-099).

### Prompt 100 · Mở dự án trong VS Code

AI mở cửa sổ VS Code mới tại thư mục dự án LinguaFlow đang phát triển và xác nhận Explorer hiển thị đúng mã nguồn/tài liệu. Không sửa chức năng. Preview cũ trong cửa sổ đang trỏ tới tệp của bản Downloads nên báo “File not found”; cần mở lại preview nếu sử dụng. Xem [Prompt 100](prompts-log.md#prompt-100).

### Prompt 101 · Khởi động vai trò AI Workflow Orchestrator

AI xác nhận sẵn sàng điều phối ChatGPT, Claude và Antigravity theo quy trình người dùng cung cấp, đồng thời mời người dùng gửi mục tiêu dự án hiện tại. Chưa lập kế hoạch/sub-prompt khi mục tiêu chưa được nêu. Xem [Prompt 101](prompts-log.md#prompt-101).

### Prompt 102 · Kế hoạch nâng cấp SRS, dictation và chấm viết AI

AI rà kiến trúc và module hiện có, đồng thời tham khảo luồng Studee/VEnglish. Lập phương án giao Claude đặc tả UX/UI dựa trên ảnh tham khảo và giao Antigravity tích hợp vào HTML/CSS/ES modules cùng Mock API hiện hữu. SRS, dictation và khung AI chấm bài phía giảng viên đã có nền; phần cần xác định rõ là nâng cấp trải nghiệm/tích hợp và phạm vi luyện viết AI cho sinh viên. Chưa sửa code; ảnh người dùng nhắc chưa được đính kèm. Xem [Prompt 102](prompts-log.md#prompt-102).

### Prompt 103 · Khảo sát trực tiếp Studee và VEnglish

AI xem trực tiếp Studee Video và các luồng VEnglish về danh mục/nghe chép chính tả/học từ. Studee Video cho thấy tab tính năng và lộ trình theo mục tiêu; VEnglish có luyện theo chặng/câu, nghe lại/đổi tốc độ, gợi ý và phản hồi khi chép, cùng học từ bằng nghe/định nghĩa rồi gõ. Trang luyện viết Studee chuyển hướng tới đăng nhập nên nội dung riêng không được kiểm chứng. Cập nhật kế hoạch và prompt bàn giao; chưa sửa code. Xem [Prompt 103](prompts-log.md#prompt-103).

### Prompt 104 · Gửi phân công cho Claude và Antigravity

Đã gửi Claude nhiệm vụ tạo đặc tả và prototype UI cho SRS, dictation, luyện viết AI và dashboard. Đã gửi Antigravity nhiệm vụ rà code có dẫn chứng trên đúng workspace LinguaFlow, chưa sửa file trước khi nhận đặc tả Claude. Hai tác vụ đang chạy; chưa có kết quả cuối và chưa có thay đổi mã nguồn. Xem [Prompt 104](prompts-log.md#prompt-104).

### Prompt 105 · Phát triển trên website đang có

Theo chỉ đạo người dùng, phát triển trực tiếp trên LinguaFlow hiện hữu; prototype Claude chỉ làm tài liệu tham khảo. Antigravity đã chỉnh các module SRS flashcard, dictation S03, helper chấm rubric viết mô phỏng và phần lưu nháp/lịch sử tại V04 `#/write`; phần tự luyện ghi vào `writingPractices`, giữ riêng khỏi `submissions` và `drafts` chính thức. Codex bổ sung CSS cho thẻ tiến độ, đối chiếu từ, rubric và lịch sử. Antigravity dừng trước khi gửi báo cáo hoàn tất do giới hạn quota. `npm test`: 192/192 đạt; `node --check` đạt cho các tệp JS đã rà và hai CSS cân bằng ngoặc. Chưa xác minh tương tác/hiển thị trên trình duyệt: lần mở server local bị môi trường từ chối với `EPERM` khi bind `127.0.0.1:5179`. Cần nhóm kiểm tra lưu sau reload và các trạng thái feedback. Xem [Prompt 105](prompts-log.md#prompt-105).

### Prompt 106 · Design System và bộ ảnh Penci

AI rà token và ảnh hiện có, lấy sáu chủ đề từ db.json, mở Penci trên Cốc Cốc để xác nhận danh mục mẫu và lối vào tạo ảnh AI. Đầu ra là đề xuất bố cục, bảng màu, typography, quy ước đường dẫn ảnh, thao tác Penci và prompt tiếng Anh. WebP trực tiếp chưa được xác minh. Nhóm tạo ảnh và chốt bố cục trước khi xuất code. Xem [Prompt 106](prompts-log.md#prompt-106).

### Prompt 107 · Triển khai và mở LinguaFlow

AI tạo hero bằng Penci trên Cốc Cốc, tối ưu JPG và tạo bộ SVG riêng trong workspace. Ghép vào trang chủ, dashboard, danh mục bài nghe; cập nhật luồng chọn câu trong transcript. Mở bản demo trên Cốc Cốc bằng tài khoản sinh viên mẫu. 192/192 test hiện có đạt và năm module JS qua kiểm tra cú pháp. Thao tác trực tiếp đã kiểm tra trang chủ, dashboard, lật thẻ, kiểm tra một câu chép và mở luyện viết. Chưa có nghiệm thu mobile hoặc xác nhận mọi tương tác đầu cuối. Xem [Prompt 107](prompts-log.md#prompt-107).

### Prompt 108 · Mobile, quiz, luyện viết và tiện ích

AI bổ sung menu tiện ích học tập, gợi ý từ/IPA, nền CSS và lưới thẻ kỹ năng theo kích thước màn hình. Sửa báo lưu viết khi LocalStorage lỗi. 192/192 test Node đạt. Đã nộp quiz 5 câu, xác minh dữ liệu còn sau tải lại, lưu phản hồi viết và thử cả tình huống lỗi lưu rồi lưu lại. Dùng viewport 320/390/430 px trong Cốc Cốc phiên riêng; chưa thử thiết bị vật lý. Đã mở lại Dashboard với menu Tiện ích mở sẵn. Xem [Prompt 108](prompts-log.md#prompt-108).

### Prompt 109 · Bộ ảnh Penci cho trang chủ và luyện nghe

Tạo hai ảnh nguồn bằng Penci, cắt và tối ưu thành một banner cùng sáu bìa chủ đề. Tích hợp vào trang chủ và luyện nghe, thu gọn banner và bộ lọc. Cốc Cốc đã mở hai tab; kiểm tra 390 và 1440 px xác nhận ảnh tải và vào bài nghe được. Xem [Prompt 109](prompts-log.md#prompt-109).

### Prompt 110 · Minh họa Penci và hiệu ứng cuộn

AI xem unDraw, tạo bộ ảnh Penci riêng rồi ghép nền/bìa Từ vựng, Quiz và Luyện viết. Thêm hiệu ứng cuộn, hover, đổi mặt thẻ và hỗ trợ giảm chuyển động. 192/192 test Node; Cốc Cốc xác minh 390/1440 px, ảnh, nhóm thao tác chính và motion. Ba màn đã mở ở ba tab. Xem [Prompt 110](prompts-log.md#prompt-110).

### Prompt 111–112 · Ba màn học và nguồn tài nguyên có sẵn

Tích hợp ba ảnh Penci, nền dùng chung, bìa chủ đề và ảnh dự phòng cho video. Tải ba icon Lucide từ kho chính thức và lưu giấy phép. Mở rộng hiệu ứng cuộn có hỗ trợ giảm chuyển động cho Luyện đọc, Phát âm và Video. 192/192 test Node, Cốc Cốc ở 390/1440 px xác nhận hiển thị và điều hướng chính. Đã mở cả ba tab. Xem [Prompt 111](prompts-log.md#prompt-111) và [Prompt 112](prompts-log.md#prompt-112).

### Prompt 113 · Bộ công cụ Claude: Playwright MCP, 4 skill và CLAUDE.md

Claude tạo `.mcp.json` (Playwright MCP qua npx), 4 skill trong `.claude/skills/` và `CLAUDE.md` mô tả kiến trúc thật của repo, quy ước và bảng kích hoạt skill. Máy chưa có Node.js nên MCP chưa chạy và chưa kiểm tra kết nối; nhóm cần cài Node LTS rồi xác nhận bằng `/mcp`. Xem [Prompt 113](prompts-log.md#prompt-113).

### Prompt 114 · Design System v2, trang chủ và thư viện bài học

Claude dùng trình duyệt tích hợp (Playwright MCP chưa chạy vì thiếu Node) để phân tích studee.edu.vn và venglish.org, chỉ lấy cảm hứng bố cục/token. Tạo `css/design-system.css`, `css/responsive.css`, viết lại giao diện trang chủ và thêm `pages/guest-lessons.html` có lọc, tìm kiếm và đủ trạng thái. Kiểm tra 1440/375 px không tràn ngang, không lỗi console; kiểm tra logic domain trong trình duyệt. Chưa chạy `npm test`. Xem [Prompt 114](prompts-log.md#prompt-114).

### Prompt 115 · Chuyển toàn bộ màn sang Design System v2

Claude thêm `css/ds-bridge.css` và nạp CSS v2 vào mọi trang, đổi token và component dùng chung thay vì viết lại từng màn. Quét 27 trang ở 1440/375 px với đủ bốn vai trò: không tràn ngang sau khi sửa màn Tự học. Lỗi còn lại là API video 404 do chạy server tĩnh. Chưa chạy `npm test`. Xem [Prompt 115](prompts-log.md#prompt-115).

### Prompt 116 · Bản demo công khai trên GitHub Pages

Người dùng chỉ có quyền đọc repo nhóm nên Claude hỏi lại, rồi theo yêu cầu tạo repo công khai `luuphamxuanphu-dotcom/lingflow` chỉ chứa phần web tĩnh và bật GitHub Pages: https://luuphamxuanphu-dotcom.github.io/lingflow/. Kiểm tra trên link thật: trang chủ, thư viện bài học, màn flashcard sinh viên tải được, không lỗi console. Phát hiện thư viện bài học kẹt ở "đang tải" khi tab không vẽ khung hình; đã đổi sang `setTimeout` và đẩy bản sửa. Xem [Prompt 116](prompts-log.md#prompt-116).

### Prompt 117 · Một nguồn sự thật cho XP, chuỗi và số từ

Claude tìm được nguyên nhân số liệu lệch: khu tự học tạo số mẫu cố định (1.320 XP, 12 ngày, 126 từ) rồi cộng riêng. Chuyển XP/chuỗi/thẻ đã nhớ/điểm quiz về tính từ `linguaflow.db.v1` bằng `learnerMetrics`, thêm migration có sao lưu, chống ghi trùng bằng `eventId`, bỏ số cố định và gắn nhãn demo. Kiểm tra trong trình duyệt với 2 sinh viên: hai khu khớp nhau trước và sau một lượt luyện. Chưa chạy `npm test` vì chưa có Node. Xem [Prompt 117](prompts-log.md#prompt-117) và `docs/progress-metrics.md`.

### Prompt 118 · Cài Node, test và kiểm toán backend

Được người dùng đồng ý, Claude cài Node.js LTS 26.15.0. `npm test` ban đầu 198/199 (lỗi khóa tệp SQLite trên Windows). Kiểm toán backend phát hiện và sửa: sinh viên có thể ghi đè bài nộp của người khác bằng `id`, giảng viên có thể chuyển thẻ của người khác, `npm start` trên Windows trả 404 cho mọi trang con. Thêm test phân quyền; `npm test` 201/201 đạt; kiểm qua HTTP các trường hợp 401/403/415. Xem [Prompt 118](prompts-log.md#prompt-118).

### Prompt 119 · Quản trị tài khoản ở chế độ máy chủ

Claude thêm API quản trị tài khoản (tạo GV/admin, khóa, đổi vai trò, nhật ký), migration SQLite có đánh số, script `npm run create-admin`, và nối màn Người dùng của admin với API khi chạy `npm start`. Test 204/204; thử thật trong trình duyệt và qua HTTP với dữ liệu tạm. Xem [Prompt 119](prompts-log.md#prompt-119) và `docs/api-contract.md`.

### Prompt 120 · Đẩy mã lên GitHub, chuẩn bị Render

Theo yêu cầu, Claude đẩy toàn bộ dự án (trừ dữ liệu cục bộ và metadata hosting) vào repo công khai `luuphamxuanphu-dotcom/lingflow`, sửa lỗi build Pages do thư mục checkout lồng, và thêm `render.yaml` + tự tạo admin từ biến môi trường để triển khai backend trên Render Free. Pages đã cập nhật; Render chờ người dùng tạo tài khoản. Xem [Prompt 120](prompts-log.md#prompt-120).
