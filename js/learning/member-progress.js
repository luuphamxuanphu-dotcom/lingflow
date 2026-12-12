import { api } from "../api.js";
import { evaluateWritingPractice } from "../domain/ai-mock.js";

const activityKinds = {
  listen: "listening",
  speak: "speaking",
  read: "reading",
  write: "writing-practice",
  chat: "conversation",
  pron: "pronunciation",
  flash: "flashcard",
  exam: "exam",
  grammar: "grammar",
  focus: "focus",
};

window.LF = window.LF || {};
window.LF.rubricEvaluate = evaluateWritingPractice;

window.addEventListener("linguaflow:member-completed", async ({ detail }) => {
  const kind = activityKinds[detail];
  const id = Number(window.LF_MEMBER_USER_ID);
  if (!kind || !id) return;
  try {
    if (!api.snapshot()) await api.init();
    await api.transaction((db, put) => {
      const user = db.users.find((row) => row.id === id);
      if (user?.role !== "student" || user.status !== "active") return;
      put("progressLogs", {
        studentId: id,
        kind,
        source: "member-practice",
        status: "completed",
        minutes: detail === "write" ? 5 : 0,
        date: new Date().toLocaleDateString("en-CA"),
      });
    });
  } catch {
    window.LF.ui.toast("Chưa đồng bộ lượt luyện vào tổng quan. Tiến độ vẫn nằm trong khu tự học.", { icon: "info" });
  }
});

window.addEventListener("linguaflow:writing-sync", async ({ detail }) => {
  const id = Number(window.LF_MEMBER_USER_ID);
  if (!id || !detail?.promptId) return;
  try {
    if (!api.snapshot()) await api.init();
    await api.transaction((db, put) => {
      const user = db.users.find((row) => row.id === id);
      if (user?.role !== "student" || user.status !== "active") return;
      const old = (db.writingPractices || []).find(
        (row) => row.studentId === id && row.promptId === detail.promptId,
      );
      put("writingPractices", {
        ...old,
        studentId: id,
        promptId: detail.promptId,
        promptTitle: detail.promptTitle || old?.promptTitle || "",
        level: detail.level || old?.level || "B1",
        draftText: detail.draftText ?? old?.draftText ?? "",
        history: Array.isArray(detail.history) ? detail.history : old?.history || [],
        lastReviewedAt: detail.lastReviewedAt ?? old?.lastReviewedAt ?? null,
        status: detail.history?.length ? "reviewed" : "draft",
      });
    });
  } catch {
    /* Không chặn thao tác lưu nháp/lịch sử cục bộ của sinh viên trong linguaflow.member.v1 */
  }
});
