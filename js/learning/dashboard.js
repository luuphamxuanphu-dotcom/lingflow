import {
  $,
  $$,
  esc,
  href,
  stat,
  empty,
  badge,
  toast,
  chart,
  progress,
  textarea,
  icon,
  celebrate,
} from "../ui.js";
import { studentOverview, makePlan, startingChecklist } from "../domain/analytics.js";
import { isLate } from "../domain/assessment.js";
import { barChart, skillBars } from "../components/charts.js";
import { mountAI } from "../components/ai-panel.js";
import { refreshGamify } from "../components/gamify.js";
import { learningArt } from "../components/learning-art.js";
import { summarizeSrs } from "../domain/srs.js";
function renderChecklist(steps) {
  const count = steps.filter((step) => step.done).length;
  const next = steps.find((step) => !step.done);
  const percent = Math.round((count / steps.length) * 100);
  return `<section class="card onboarding mb" aria-labelledby="start-title">
    <div class="onboarding-head">
      <h2 id="start-title">Bắt đầu với LinguaFlow</h2>
      <span class="onboarding-count">${count}/${steps.length} hoàn thành</span>
    </div>
    ${progress(percent, "Tiến độ lộ trình bắt đầu")}
    <ol class="onboarding-steps">${steps
      .map(
        (step) => `<li class="${step.done ? "done" : "pending"}">
        <span class="onboarding-mark" aria-hidden="true">${step.done ? "✓" : ""}</span>
        <span class="onboarding-text"><strong>${step.label}</strong><small>${step.done ? "Đã hoàn thành" : "Chưa hoàn thành"}</small></span>
        ${step === next ? `<a class="btn primary sm" href="${href(step.route)}">Bắt đầu</a>` : ""}
      </li>`,
      )
      .join("")}</ol>
  </section>`;
}

export function dashboard({ api, user }) {
  const db = api.snapshot(),
    s = studentOverview(db, user.id),
    root = $("#content");
  const mySubmissions = db.submissions
    .filter((sub) => sub.studentId === user.id)
    .map((sub) => ({
      sub,
      assignment: db.assignments.find((a) => a.id === sub.assignmentId),
    }))
    .filter((row) => row.assignment)
    .sort(
      (a, b) =>
        Number(b.sub.status === "graded") -
          Number(a.sub.status === "graded") ||
        String(b.sub.gradedAt || b.sub.submittedAt).localeCompare(
          String(a.sub.gradedAt || a.sub.submittedAt),
        ),
    )
    .slice(0, 4);
  const activeSets = new Set(db.vocabSets.filter((set) => set.status === "active").map((set) => set.id));
  const cards = db.flashcards.filter((card) => card.status === "active" && activeSets.has(card.setId));
  const { dueCount } = summarizeSrs(cards, db.cardReviews, user.id);
  const listeningById = new Map(db.listeningLessons.filter((lesson) => lesson.status === "active").map((lesson) => [lesson.id, lesson]));
  const listening = (db.listeningProgress || [])
    .filter((item) => item.studentId === user.id && listeningById.has(item.lessonId))
    .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)))[0];
  const writing = (db.writingPractices || [])
    .filter((item) => item.studentId === user.id && item.draftText?.trim())
    .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)))[0];
  const listeningRoute = href("student-listening") + (listening ? `?lesson=${listening.lessonId}` : "");
  const nextRoute = listening ? listeningRoute : href("student-personal-learning") + "#/path";
  root.innerHTML =
    `<section class="card learning-today mb">
      <div><p class="eyebrow">HỌC HÔM NAY</p><h1>Chào ${esc(user.name.split(" ").at(-1))}</h1>
      <p>${listening ? esc(listeningById.get(listening.lessonId).title) : "Tiếp tục theo lộ trình học của bạn."}</p>
      <a class="btn primary" href="${nextRoute}">Học tiếp</a></div>
      ${learningArt("home/dashboard-resume.svg", { width: 240, height: 180 })}
    </section>
    <nav class="learning-next mb" aria-label="Hoạt động học tập">
      <a class="card" href="${href("student-flashcard")}"><strong>Ôn thẻ SRS</strong><small>${dueCount} thẻ đến hạn hoặc chưa ôn</small></a>
      <a class="card" href="${listeningRoute}"><strong>Nghe chép chính tả</strong><small>${listening ? "Mở lại bài đang học" : "Chọn bài nghe"}</small></a>
      <a class="card" href="${href("student-personal-learning")}#/write"><strong>Luyện viết</strong><small>${writing ? esc(writing.promptTitle || "Có bản nháp") : "Mở đề và rubric"}</small></a>
    </nav>` +
    renderChecklist(startingChecklist(db, user.id)) +
    `<div class="grid two mb">
      <section class="card shortcut-card"><p class="eyebrow">Học qua video</p><h2>Nghe từng câu, tra từ ngay trong ngữ cảnh</h2><p>Bài học có transcript, điều khiển theo câu và bài tập hiểu nội dung.</p><a class="btn primary" href="${href("student-video")}">Mở thư viện video</a></section>
      <section class="card plan-nudge"><p class="eyebrow">10 phút mỗi ngày</p><h2>Một gói ôn nhỏ, một bước tiến rõ ràng</h2><p>Ôn từ khó, sửa câu sai và viết lại bằng lời của bạn.</p><a class="btn" href="#today-plan">Xây dựng gói ôn hôm nay</a></section>
    </div><div class="grid four mb">${stat("Từ đã ghi nhớ", s.learned, "Theo lịch sử và đánh giá mới nhất", "book")}${stat("Điểm quiz TB", s.average ?? "—", "Thang điểm 10", "checks")}${stat("Thời gian luyện", `${s.minutes} phút`, "Ước lượng từ phiên luyện", "clock")}${stat("Chuỗi ngày học", `${s.streak} ngày`, "Ngày học liên tiếp", "flame")}</div><section class="card mb"><div class="card-head"><h2>Bài đã nộp & phản hồi</h2><a class="btn sm" href="${href("student-submission")}">Mở trang bài tập</a></div>${
      mySubmissions.length
        ? mySubmissions
            .map(({ sub, assignment }) => {
              const graded = sub.status === "graded",
                feedback = (sub.feedback || "").trim(),
                preview =
                  feedback.length > 120
                    ? `${feedback.slice(0, 117).trim()}…`
                    : feedback,
                at = new Date(
                  sub.gradedAt || sub.submittedAt,
                ).toLocaleDateString("vi-VN");
              return `<a class="task" href="${href("student-submission")}?assignment=${assignment.id}"><span class="task-icon">${icon("clipboard")}</span><div class="task-main"><div class="row between"><h3>${esc(assignment.title)}</h3>${badge(sub.status)}</div><p>${graded ? `Điểm chính thức <strong>${sub.score}/10</strong> · ${at}` : `Đã nộp ${at} · chờ giảng viên chấm`}${isLate(sub, assignment) ? ' <span class="badge amber">Nộp muộn</span>' : ""}</p>${graded && preview ? `<p class="small muted">“${esc(preview)}”</p>` : ""}</div></a>`;
            })
            .join("")
        : empty(
            "Chưa có bài đã nộp",
            "Bài nộp và phản hồi của giảng viên sẽ xuất hiện tại đây.",
          )
    }</section><div class="dashboard-grid"><div class="stack"><section class="card"><div class="card-head"><h2>Từ vựng theo tuần</h2><span class="badge gray">4 tuần gần đây</span></div>${barChart(s.weeks, "Số từ ghi nhớ riêng biệt theo tuần")}<p class="small muted mt">Mỗi từ chỉ tính một lần trong một tuần; số từ hiện còn nhớ lấy theo đánh giá mới nhất.</p></section><section class="card"><h2>Điểm quiz qua các lượt</h2>${
      s.results.length
        ? barChart(
            s.results.slice(-7).map((r, i) => ({
              label: `Lượt ${Math.max(1, s.results.length - 6) + i}`,
              value: r.score,
            })),
            "Điểm quiz",
            10,
          )
        : empty("Chưa có lượt quiz")
    }</section><section class="card" id="today-plan"><div id="plan-ai"></div><div id="saved-plan"></div></section></div><aside class="stack"><section class="card"><h2>Hồ sơ kỹ năng</h2>${skillBars(s.skills)}<hr class="divider"><h3>Phân bổ lượt thực hành</h3>${barChart(s.activity, "Số lượt thực hành theo kỹ năng")}<p class="small muted">Nghe: bài luyện có điểm. Từ vựng: quiz/bài từ vựng. Nói, viết: điểm giảng viên. Chưa có lượt được ghi rõ thay vì gán điểm 0.</p></section><section class="card"><h2>Nhịp học trong tuần</h2>${chart(s.logs)}</section><section class="card"><h2>Việc cần làm</h2>${
      db.assignments
        .filter(
          (a) =>
            a.status === "active" &&
            a.studentIds.includes(user.id) &&
            !db.submissions.some(
              (s) => s.studentId === user.id && s.assignmentId === a.id,
            ),
        )
        .slice(0, 4)
        .map(
          (a) =>
            `<a class="task" href="${href("student-submission")}?assignment=${a.id}"><span class="task-icon">${icon("clipboard")}</span><div><h3>${esc(a.title)}</h3><p>Hạn ${new Date(a.dueAt).toLocaleString("vi-VN")}</p></div></a>`,
        )
        .join("") || empty("Không có bài chưa nộp")
    }</section></aside></div>`;
  function renderSaved() {
    const plans = api
        .snapshot()
        .reviewPlans.filter((p) => p.studentId === user.id),
      p = plans.at(-1);
    $("#saved-plan").innerHTML = p
      ? `<hr class="divider"><div class="row between"><h3>Gói ôn đã lưu · ${new Date(p.createdAt).toLocaleDateString("vi-VN")}</h3><span class="badge">${p.status === "completed" ? "Hoàn thành" : "10 phút"}</span></div>${p.steps.map((step, i) => `<div class="plan-step"><span class="plan-minutes">${step.minutes}′</span><div class="task-main"><strong>${esc(step.title)}</strong>${step.kind === "cards" ? `<p><a href="${href("student-flashcard")}?cards=${p.cardIds.join(",")}">Mở thẻ trong gói</a></p>` : step.kind === "quiz" ? `<p><a href="${href("student-quiz")}?plan=${p.id}">Luyện lại câu sai</a></p>` : ""}</div></div>`).join("")}${textarea("reflection", "Hai câu thực hành / ghi chú", p.reflection || "", 'maxlength="1000"')}<button class="btn primary" id="complete-plan" ${p.status === "completed" ? "disabled" : ""}>Lưu ghi chú & hoàn thành gói</button>`
      : empty(
          "Chưa có gói ôn đã lưu",
          "Tạo gợi ý, xem xét rồi chấp nhận để lưu.",
        );
    if (p)
      $("#complete-plan").onclick = async (e) => {
        e.currentTarget.disabled = true;
        try {
          const text = $("[name=reflection]").value.trim();
          if (text.length < 10)
            throw Error("Nhập ít nhất 10 ký tự ghi chú về điều vừa học.");
          await api.transaction((current, put) => {
            const stored = current.reviewPlans.find((x) => x.id === p.id);
            if (stored.status === "completed") return;
            put("reviewPlans", {
              ...stored,
              status: "completed",
              reflection: text,
              completedAt: new Date().toISOString(),
            });
            put("progressLogs", {
              studentId: user.id,
              kind: "review-plan",
              resourceId: p.id,
              minutes: 2,
              date: new Date().toLocaleDateString("en-CA"),
              status: "completed",
            });
          });
          toast(
            "Đã lưu ghi chú. Các bài ôn được ghi nhận riêng, không cộng trùng 10 phút.",
            "success",
          );
          celebrate(14);
          refreshGamify();
          renderSaved();
        } catch (err) {
          toast(err.message);
          e.currentTarget.disabled = false;
        }
      };
  }
  mountAI($("#plan-ai"), {
    title: "AI-3 · Gói ôn tập 10 phút hôm nay",
    getInput: () => ({ id: user.id, revision: api.snapshot().revision }),
    generate: () => makePlan(api.snapshot(), user.id),
    renderResult: (r) =>
      r.empty
        ? empty("Chưa đủ dữ liệu cá nhân hóa", r.explanation)
        : `<ol>${r.steps.map((step) => `<li><strong>${step.minutes} phút</strong> · ${esc(step.title)}</li>`).join("")}</ol>${textarea("planNote", "Ghi chú / mục tiêu có thể sửa", "Ôn kỹ các từ khó và giải thích lại câu quiz sai.", 'maxlength="500"')}`,
    acceptLabel: "Chấp nhận & lưu gói ôn",
    acceptedMessage: "Đã lưu gói ôn. Bạn có thể mở từng phần bên dưới.",
    onAccept: async (r, state) => {
      if (r.empty)
        throw Error("Chưa có từ hoặc câu sai để tạo gói. Hãy luyện tập trước.");
      await api.save("reviewPlans", {
        studentId: user.id,
        cardIds: r.cardIds,
        questions: r.questions,
        steps: r.steps,
        note: $("[name=planNote]", state).value.trim(),
        status: "active",
        date: new Date().toLocaleDateString("en-CA"),
      });
      toast("Đã lưu gói ôn cá nhân.");
      renderSaved();
    },
    manual: () => (location.href = href("student-flashcard")),
  });
  renderSaved();
}
