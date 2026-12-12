import { $, $$, esc, href, icon, date, toast } from "../ui.js";

const roleLabels = {
  student: "sinh viên",
  teacher: "giảng viên",
  admin: "quản trị",
};

function attempt() {
  try {
    return JSON.parse(sessionStorage.getItem("linguaflow.session"));
  } catch {
    return null;
  }
}

export function mountNotFound(host, { db }) {
  const session = attempt();
  const user = db.users.find(
    (u) => u.id === session?.id && u.status === "active",
  );
  host.innerHTML = `<section class="not-found" aria-labelledby="not-found-title">
    <p class="eyebrow">Lỗi 404 · Shared view C04</p>
    <div class="not-found-code" aria-hidden="true">404</div>
    <h1 id="not-found-title">Trang này không tồn tại</h1>
    <p>Đường dẫn có thể đã được đổi tên, di chuyển hoặc bị gõ sai. Trang lỗi dùng chung không hiển thị dữ liệu nội bộ của lớp học.</p>
    <div class="row not-found-actions">${
      user
        ? `<a class="btn primary" href="${href(`${user.role}-dashboard`)}">Mở không gian ${roleLabels[user.role]}</a><a class="btn" href="${href("index")}">Về trang chủ</a>`
        : `<a class="btn primary" href="${href("index")}">Về trang chủ</a><button class="btn" type="button" id="not-found-login">Đăng nhập demo</button>`
    }</div>
    <p class="note small">Nếu bạn vừa bấm một liên kết trong bài học, hãy quay lại màn trước rồi thử lại. Liên kết hỏng cần được báo cho nhóm phụ trách màn hình đó.</p>
  </section>`;
  $("#not-found-login")?.addEventListener("click", () => $("#login")?.click());
}

const archiveSample = {
  title: "Bộ từ đã lưu trữ",
  text: "Chủ đề lưu trữ bị ẩn khỏi danh sách tạo bài mới nhưng lịch sử học và liên kết cũ vẫn được giữ.",
};

export function mountStateGallery(host, { db }) {
  const pending = db.submissions.find((s) => s.status === "pending");
  const pendingAssignment = db.assignments.find(
    (a) => a.id === pending?.assignmentId,
  );
  const graded = db.submissions.find((s) => s.status === "graded");
  const gradedAssignment = db.assignments.find(
    (a) => a.id === graded?.assignmentId,
  );
  host.innerHTML = `<div class="page-heading"><div><p class="eyebrow">C08 · Design-only page</p><h1>Bộ trạng thái dùng chung</h1><p>Mẫu Loading, Empty, Success, Error, Pending, Rejected, Completed, Archived và Disabled dùng cùng token/component với 16 màn cốt lõi.</p></div><span class="badge gray">Không phải màn thứ 17</span></div>
    <p class="note small">Trang minh họa thiết kế, không lưu dữ liệu mới. Pending và Completed lấy từ bản ghi seed hiện có. Rejected chỉ dùng cho panel gợi ý AI (C09); hệ thống không có trạng thái từ chối bài nộp.</p>
    <div class="state-grid">
      <article class="card state-card"><div class="row between"><h2>Loading</h2><span class="badge gray">ST01</span></div><div class="state-demo"><div class="loading" role="status" aria-busy="true">Đang tải bài luyện…</div></div><p class="small muted">Dùng khi mở danh sách hoặc dashboard. Chặn submit lặp và không báo thành công sớm.</p><p class="small muted">Màn: S01–S05, T01–T05, A01–A03.</p></article>
      <article class="card state-card"><div class="row between"><h2>Empty</h2><span class="badge gray">ST02 · ST03</span></div><div class="state-demo"><div class="state-empty-sample"><strong>Chưa có bài được giao</strong><span>Giảng viên chưa giao bài cho lớp này.</span></div><div class="state-empty-sample"><strong>Không có kết quả phù hợp</strong><span>Thử xóa bộ lọc hoặc chọn cấp độ khác.</span></div></div><p class="small muted">Phân biệt “chưa có dữ liệu” với “bộ lọc không khớp”; luôn có hành động quay lại hoặc xóa bộ lọc.</p><p class="small muted">Màn: S05, T02, T04, A02.</p></article>
      <article class="card state-card"><div class="row between"><h2>Success</h2><span class="badge green">ST04</span></div><div class="state-demo"><div class="state-alert success" role="status">${icon("checks")}<div><strong>Đã lưu bộ từ.</strong><span>Thay đổi đã được ghi vào dữ liệu trình duyệt này.</span></div></div></div><p class="small muted">Thông báo ngắn sau thao tác thật; kèm đường xem lại bản ghi hoặc tiếp tục.</p><p class="small muted">Màn: G03, S02–S05, T02–T05, A02–A03.</p></article>
      <article class="card state-card"><div class="row between"><h2>Error</h2><span class="badge red">ST05</span></div><div class="state-demo"><div class="state-alert error" role="alert">${icon("alert")}<div><strong>Chưa tải được dữ liệu.</strong><span>Mock API bị gián đoạn; bản nháp vẫn được giữ.</span></div></div><button class="btn sm" type="button" data-demo-action="Đã thử lại (mô phỏng). Không có dữ liệu nào bị thay đổi.">Thử lại</button></div><p class="small muted">Lỗi tải hoặc lỗi ghi phải có Retry, giữ nháp và không che mất đường quay lại.</p><p class="small muted">Màn: mọi màn có tải/ghi, C03, C05, C06.</p></article>
      <article class="card state-card"><div class="row between"><h2>Pending</h2><span class="badge amber">ST06</span></div><div class="state-demo"><div class="row between"><strong>${esc(pendingAssignment?.title || "Bài tập đã nộp")}</strong><span class="badge amber">Chờ chấm</span></div><p class="small muted">Đã nộp ${date(pending?.submittedAt)} · Chưa có điểm công bố. Người học vẫn xem được bài đã nộp.</p></div><p class="small muted">Chỉ cập nhật khi còn hạn và chưa chấm; không hiển thị điểm dự kiến như điểm chính thức.</p><p class="small muted">Màn: S05, T05, C09.</p></article>
      <article class="card state-card"><div class="row between"><h2>Rejected</h2><span class="badge red">ST12 · C09</span></div><div class="state-demo"><div class="state-alert neutral">${icon("sparkles")}<div><strong>Đã từ chối gợi ý.</strong><span>Nội dung gốc được giữ nguyên; kết quả AI không được lưu hay công bố.</span></div></div><div class="row"><button class="btn sm" type="button" data-demo-action="Đã mở đầu vào để chỉnh tay (mô phỏng).">Chỉnh đầu vào</button><button class="btn sm" type="button" data-demo-action="Đã chuyển sang làm thủ công (mô phỏng).">Dùng thủ công</button></div></div><p class="small muted">Chỉ áp dụng cho panel gợi ý AI; không phải trạng thái bài nộp và không thêm quy trình “giảng viên từ chối bài”.</p><p class="small muted">Màn: C09 trong S01, S02, S05, T02, T03, T05.</p></article>
      <article class="card state-card"><div class="row between"><h2>Completed</h2><span class="badge green">ST07</span></div><div class="state-demo"><div class="row between"><strong>${esc(gradedAssignment?.title || "Bài tập đã chấm")}</strong><span class="badge green">Đã chấm</span></div><p class="small muted">Điểm chính thức <strong>${esc(graded?.score ?? "—")}/10</strong> · ${esc(graded?.feedback?.slice(0, 90) || "Phản hồi của giảng viên hiển thị tại đây.")}${graded?.feedback?.length > 90 ? "…" : ""}</p></div><p class="small muted">Đã chấm hoặc hoàn thành bài luyện; người học xem phản hồi và có thể làm lượt mới mà không ghi đè lịch sử.</p><p class="small muted">Màn: S03–S05, T04–T05.</p></article>
      <article class="card state-card"><div class="row between"><h2>Archived</h2><span class="badge gray">ST08</span></div><div class="state-demo"><div class="row between"><strong>${esc(archiveSample.title)}</strong><span class="badge gray">Lưu trữ</span></div><p class="small muted">${esc(archiveSample.text)}</p></div><p class="small muted">Lưu trữ khác vô hiệu hóa và khác xóa vật lý; thao tác cần xác nhận và có đường xem lại khi có quyền.</p><p class="small muted">Màn: T02–T04, A02–A03.</p></article>
      <article class="card state-card"><div class="row between"><h2>Disabled</h2><span class="badge red">ST09</span></div><div class="state-demo"><label class="state-disabled-field">Điểm bài nộp<input value="8.0" disabled></label><button class="btn" type="button" disabled>Lưu thay đổi</button><p class="small muted">Bài đã chấm nên biểu mẫu bị khóa; người học chỉ xem phản hồi.</p></div><p class="small muted">Nêu rõ lý do khóa và hành động thay thế; không chỉ làm mờ nút mà không giải thích.</p><p class="small muted">Màn: G03, S04–S05, A02, C05.</p></article>
    </div>
    <p class="note small">Các nút trong trang chỉ phát thông báo mô phỏng để xem trạng thái; không tạo, sửa hay xóa bản ghi. Liên kết tới màn vai trò sẽ đi qua role guard nếu chưa đăng nhập.</p>`;
  $$("[data-demo-action]", host).forEach(
    (button) =>
      (button.onclick = () => toast(button.dataset.demoAction)),
  );
}
