"""Build the lecturer-facing LinguaFlow concept brief."""

from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import ImageReader, simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "output/pdf/linguaflow-de-xuat-de-tai-giang-vien.pdf"
OUTPUT.parent.mkdir(parents=True, exist_ok=True)

pdfmetrics.registerFont(TTFont("ArialUnicode", "/System/Library/Fonts/Supplemental/Arial Unicode.ttf"))
pdfmetrics.registerFont(TTFont("ArialBold", "/System/Library/Fonts/Supplemental/Arial Bold.ttf"))

W, H = A4
NAVY = colors.HexColor("#14273F")
TEAL = colors.HexColor("#0C8E7C")
BLUE = colors.HexColor("#2166DC")
MUTED = colors.HexColor("#526274")
PALE = colors.HexColor("#EAF4F2")
LIGHT = colors.HexColor("#F4F7FB")
BORDER = colors.HexColor("#DDE6EC")
WHITE = colors.white
M = 43

c = canvas.Canvas(str(OUTPUT), pagesize=A4, pageCompression=1)
c.setTitle("LinguaFlow — Đề xuất đề tài BTL-07")
c.setAuthor("Nhóm AI Gánh Còng Lưng · CSE122-67TTNT02")
c.setSubject("Thuyết minh ý tưởng và hiện trạng LinguaFlow dành cho giảng viên")


def text(x, y, value, size=10, color=NAVY, bold=False):
    c.setFillColor(color)
    c.setFont("ArialBold" if bold else "ArialUnicode", size)
    c.drawString(x, y, value)


def paragraph(x, y, value, width, size=10, leading=15, color=NAVY, bold=False):
    font = "ArialBold" if bold else "ArialUnicode"
    lines = simpleSplit(value, font, size, width)
    for line in lines:
        text(x, y, line, size, color, bold)
        y -= leading
    return y


def rounded(x, y, w, h, fill=WHITE, stroke=BORDER, radius=12):
    c.setFillColor(fill)
    c.setStrokeColor(stroke)
    c.roundRect(x, y, w, h, radius, stroke=1, fill=1)


def header(kicker, title, page):
    c.setFillColor(LIGHT)
    c.rect(0, 0, W, H, fill=1, stroke=0)
    c.setFillColor(TEAL)
    c.rect(0, H - 7, W, 7, fill=1, stroke=0)
    text(M, H - 37, "LINGUAFLOW  /  BTL-07", 9, TEAL, True)
    text(M, H - 73, title, 21, NAVY, True)
    text(M, H - 94, kicker, 9.3, MUTED)
    c.setStrokeColor(BORDER)
    c.line(M, 40, W - M, 40)
    text(M, 24, "CSE122-67TTNT02  ·  Nhóm AI Gánh Còng Lưng  ·  09/12/2026", 8, MUTED)
    text(W - M - 18, 24, f"{page}/4", 8, MUTED)


def section(y, title):
    text(M, y, title, 12, NAVY, True)
    return y - 24


def card_title_body(x, y, w, h, title, body, accent=TEAL):
    rounded(x, y - h, w, h)
    c.setFillColor(accent)
    c.roundRect(x + 13, y - 36, 4, 21, 2, fill=1, stroke=0)
    text(x + 25, y - 25, title, 11, NAVY, True)
    paragraph(x + 16, y - 49, body, w - 32, 9.2, 14, MUTED)


def image_fit(path, x, y, w, h):
    img = ImageReader(str(path))
    iw, ih = img.getSize()
    ratio = min(w / iw, h / ih)
    dw, dh = iw * ratio, ih * ratio
    c.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh)


# Page 1: positioning and concrete value proposition.
header("Đề xuất sản phẩm hỗ trợ dạy và học tiếng Anh bậc đại học", "Một vòng học – dạy – phản hồi có thể đo lường", 1)
rounded(M, 570, W - 2 * M, 145, NAVY, NAVY, 18)
text(M + 22, 680, "LINGUAFLOW", 26, WHITE, True)
paragraph(M + 22, 655, "Giảng viên chủ động tạo và giao học liệu; sinh viên luyện tập, nộp bài và nhận phản hồi; tiến độ được lưu để cả hai cùng theo dõi.", W - 2 * M - 44, 12, 20, WHITE)
text(M + 22, 589, "Từ bài học riêng lẻ thành một quy trình học tập khép kín.", 10, colors.HexColor("#94E8D6"), True)

y = section(541, "Vấn đề trong lớp học")
paragraph(M, y, "Nguồn học liệu rời rạc khiến việc giao bài, luyện tập và đối chiếu kết quả tốn công. Sinh viên khó biết mình yếu ở kỹ năng nào; giảng viên khó theo dõi tiến độ giữa các buổi học.", W - 2 * M, 10.2, 16)

card_title_body(M, 443, 243, 123, "Cho sinh viên", "Thẻ từ, bài nghe có transcript, quiz có giải thích, video học theo phụ đề và dashboard tiến độ.")
card_title_body(M + 257, 443, 252, 123, "Cho giảng viên", "Tạo học liệu, giao bài theo người nhận và hạn, nhận bài, chấm điểm và gửi nhận xét.", BLUE)

y = section(288, "Điểm nhấn của đề tài")
paragraph(M, y, "LinguaFlow hướng vào bối cảnh đại học: cùng một kho nội dung phục vụ hai vai trò, có đường đi từ tạo bài đến phản hồi. Các màn quản trị giúp kiểm soát tài khoản và nguồn học liệu. Những gợi ý AI được đặt sau bước kiểm tra/chấp nhận của người dùng; bản mô phỏng không được trình bày là AI đã triển khai.", W - 2 * M, 10.2, 16)
rounded(M, 83, W - 2 * M, 105, PALE, PALE)
text(M + 17, 165, "Mục tiêu trình bày với giảng viên", 11, TEAL, True)
paragraph(M + 17, 144, "Chứng minh một đề tài vừa có nghiệp vụ rõ (4 vai trò, 16 màn cốt lõi), vừa có sản phẩm chạy cục bộ để kiểm tra luồng học và giao bài; tiếp tục hoàn thiện thiết kế, nội dung và kiểm thử đa thiết bị theo mốc học phần.", W - 2 * M - 34, 9.8, 15)
c.showPage()


# Page 2: Studee inspiration, carefully attributed.
header("Tham khảo từ trang giới thiệu Studee · studee.edu.vn/about", "Cảm hứng và cách LinguaFlow vận dụng", 2)
y = paragraph(M, 713, "Studee trình bày hành trình học tiếng Anh dựa trên đánh giá năng lực, lộ trình phù hợp, luyện tập, phản hồi và theo dõi tiến bộ. Trang giới thiệu cũng gắn người học với giảng viên và dữ liệu học tập. LinguaFlow dùng các ý tưởng đó làm tham khảo cho bài toán lớp học đại học.", W - 2 * M, 10, 15)

steps = ["Đánh giá", "Lộ trình", "Luyện tập", "Phản hồi", "Tiến độ"]
box_w = 92
for i, step in enumerate(steps):
    x = M + i * 104
    rounded(x, 585, box_w, 57, WHITE, BORDER, 10)
    text(x + 11, 609, f"0{i+1}", 9, TEAL, True)
    text(x + 11, 593, step, 9.5, NAVY, True)
    if i < 4:
        text(x + 94, 608, "→", 14, BLUE, True)

text(M, 553, "Vận dụng vào LinguaFlow", 12, NAVY, True)
mapping = [
    ("Học phù hợp", "Lộ trình, mức CEFR và gợi ý bài tiếp theo trong giao diện; gợi ý nâng cao cần dữ liệu/AI thật."),
    ("Học chủ động", "Lật thẻ và đánh dấu nhớ; nghe – điền từ – xem transcript; quiz giải thích ngay."),
    ("Học có người dạy", "Giảng viên kiểm soát kho học liệu, tạo bài, giao cho sinh viên và phản hồi bài nộp."),
    ("Học có dữ liệu", "Lưu kết quả, trạng thái bài giao và nhật ký tiến độ; tránh hiển thị điểm giả khi thiếu dữ liệu."),
]
y = 528
for title, body in mapping:
    rounded(M, y - 54, W - 2 * M, 58)
    text(M + 13, y - 18, title, 10, TEAL, True)
    paragraph(M + 136, y - 18, body, W - 2 * M - 150, 9.2, 13)
    y -= 68

ref = Path("/Users/nguyenhoadong/Downloads/nimg_7c5cef8b74311973a0d01f8e.png")
if ref.exists():
    rounded(M, 112, W - 2 * M, 120)
    image_fit(ref, M + 12, 132, W - 2 * M - 24, 90)
    text(M + 12, 120, "Ảnh tham khảo do người dùng cung cấp: minh họa AI – LMS – dữ liệu của Studee.", 7.8, MUTED)
text(M, 88, "Nguồn: https://www.studee.edu.vn/about (trang giới thiệu chính thức, truy cập 09/12/2026).", 8, MUTED)
text(M, 72, "Ảnh trên là của Studee, không phải ảnh giao diện hoặc chức năng đã hoàn thiện của LinguaFlow.", 8, MUTED)
c.showPage()


# Page 3: implementation and evidence.
header("Trạng thái được phân biệt: đã có mã · đã kiểm tra · còn dự kiến", "LinguaFlow hiện đã có gì?", 3)
text(M, 710, "Phạm vi sản phẩm", 12, NAVY, True)
paragraph(M, 688, "Mã nguồn cục bộ có 16 màn cốt lõi cho Khách (3), Sinh viên (5), Giảng viên (5), Admin (3), cùng các màn mở rộng như học qua video, quản lý nguồn và tự học. Giao diện responsive; dữ liệu học tập mẫu được đánh dấu demo.", W - 2 * M, 9.8, 15)

rows = [
    ("Sinh viên", "Thẻ từ, bài nghe/transcript, quiz giải thích, nộp bài, xem tiến độ; thêm học video từ thư viện."),
    ("Giảng viên", "Tạo học liệu, giao bài, xem bài nộp và chấm/nhận xét; duyệt nguồn YouTube."),
    ("Dữ liệu chung", "Backend Node + SQLite có xác thực, phân quyền và API cho học liệu/bài giao; phần tự học mở rộng vẫn có dữ liệu lưu trên thiết bị."),
    ("Kiểm chứng", "Lần chạy npm test ngày 09/12/2026: 192/192 bài kiểm thử đạt; chưa kiểm thử lại trên hai máy vật lý trong lần lập PDF."),
]
y = 636
for title, body in rows:
    card_title_body(M, y, W - 2 * M, 88, title, body, TEAL if title != "Kiểm chứng" else BLUE)
    y -= 99

rounded(M, 123, W - 2 * M, 103, colors.HexColor("#FFF6E8"), colors.HexColor("#F3D9B3"))
text(M + 15, 202, "Giới hạn cần nói rõ khi trình bày", 10.5, NAVY, True)
paragraph(M + 15, 181, "Kho GitHub Public hiện mới đăng 5 tệp tài liệu Mốc 1; mã nguồn ứng dụng còn ở máy cục bộ. Site đã dựng là bản private/static, không chạy backend chung. Tính năng AI thật, chất lượng phụ đề/dịch và luồng hai thiết bị vật lý chưa được nghiệm thu toàn diện.", W - 2 * M - 30, 9.2, 14)
text(M, 97, "Mã nguồn/tài liệu: github.com/dong1729/cse122-linguaflow-ai-ganh-cong-lung", 8.1, MUTED)
text(M, 81, "Danh sách màn hình: .../blob/main/docs/screen-list.md", 8.1, MUTED)
c.showPage()


# Page 4: demo, roadmap and call for approval.
header("Kịch bản trình bày ngắn và các việc cần tiếp tục", "Vì sao đề tài có thể phát triển tiếp?", 4)
text(M, 710, "Kịch bản demo nghiệp vụ (dự kiến trình bày trên bản chạy cục bộ)", 12, NAVY, True)
demo = [
    "1  Giảng viên đăng nhập, tạo bộ từ/quiz/bài nghe và giao bài cho sinh viên.",
    "2  Sinh viên mở bài, luyện tập, làm quiz và gửi bài được giao.",
    "3  Giảng viên xem bài nộp, chấm điểm và ghi phản hồi.",
    "4  Sinh viên xem kết quả và chọn nội dung cần ôn tiếp.",
]
y = 682
for item in demo:
    rounded(M, y - 34, W - 2 * M, 43)
    paragraph(M + 13, y - 12, item, W - 2 * M - 26, 9.6, 14)
    y -= 54

y = section(440, "Kế hoạch hoàn thiện có thứ tự")
plans = [
    ("01", "Chốt màn hình & nội dung", "Nhóm rà lại tiếng Anh/CEFR, thiết kế responsive và trạng thái lỗi."),
    ("02", "Kiểm thử đầu cuối", "Chạy giảng viên và sinh viên ở hai máy; kiểm tra quyền, nộp/chấm, dữ liệu sau tải lại."),
    ("03", "Công bố & minh chứng", "Đưa mã nguồn đã duyệt lên GitHub; triển khai bản demo backend và ghi video OBS thật."),
    ("04", "AI có kiểm soát", "Chỉ tích hợp khi có dữ liệu/rubric, giải thích được kết quả và có bước người dùng xác nhận."),
]
y = 412
for n, title, body in plans:
    text(M + 4, y, n, 11, TEAL, True)
    text(M + 36, y, title, 10, NAVY, True)
    paragraph(M + 36, y - 17, body, W - 2 * M - 42, 9, 13, MUTED)
    y -= 67

rounded(M, 75, W - 2 * M, 73, NAVY, NAVY)
paragraph(M + 17, 125, "Đề xuất: chấp thuận LinguaFlow là đề tài BTL-07 vì nhóm đã xác định rõ người dùng, 16 màn cốt lõi và quy trình học – giao – chấm có thể kiểm tra; phần AI là hướng mở rộng được công bố đúng trạng thái.", W - 2 * M - 34, 9.7, 15, WHITE)
text(M, 57, "Nhóm tự rà soát và xác nhận nội dung trước khi nộp; tài liệu này không thay thế demo trực tiếp.", 8, MUTED)
c.showPage()
c.save()
print(OUTPUT)
