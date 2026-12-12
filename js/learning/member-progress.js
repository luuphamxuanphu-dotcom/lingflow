import { api } from "../api.js";
import { evaluateWritingPractice } from "../domain/ai-mock.js";
import { learnerMetrics } from "../domain/analytics.js";

/* Cầu nối giữa khu tự học (assets/member-experience, script thường) và Mock API chính.
 * Nguồn sự thật cho XP, chuỗi ngày, số từ đã nhớ, độ chính xác quiz là linguaflow.db.v1
 * (progressLogs, cardReviews, quizResults). Khu tự học chỉ nhận số qua sự kiện
 * "linguaflow:official-metrics" và hiển thị, không tự cộng dồn riêng. */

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
  checkpoint: "path-checkpoint",
};

window.LF = window.LF || {};
window.LF.rubricEvaluate = evaluateWritingPractice;

const memberId = () => Number(window.LF_MEMBER_USER_ID);

async function ready() {
  if (!api.snapshot()) await api.init();
}

// Tính lại từ dữ liệu đã lưu rồi gửi sang khu tự học; lỗi thì giữ số cũ và báo nguồn chưa đồng bộ.
export async function publishOfficialMetrics() {
  const id = memberId();
  if (!id) return null;
  try {
    await ready();
    const db = api.snapshot();
    const user = db.users.find((row) => row.id === id);
    if (user?.role !== "student" || user.status !== "active") return null;
    const metrics = learnerMetrics(db, id);
    window.LF.official = metrics;
    window.dispatchEvent(new CustomEvent("linguaflow:official-metrics", { detail: metrics }));
    return metrics;
  } catch {
    return null;
  }
}

window.addEventListener("linguaflow:member-completed", async ({ detail }) => {
  // Tương thích bản cũ: detail có thể là chuỗi loại hoạt động.
  const info = typeof detail === "string" ? { kind: detail } : detail || {};
  const kind = activityKinds[info.kind];
  const id = memberId();
  if (!kind || !id) return;
  try {
    await ready();
    await api.transaction((db, put) => {
      const user = db.users.find((row) => row.id === id);
      if (user?.role !== "student" || user.status !== "active") return;
      // Idempotency: cùng eventId (phát lại / hai tab) chỉ ghi một lần.
      if (info.eventId && db.progressLogs.some((log) => log.eventId === info.eventId)) return;
      put("progressLogs", {
        studentId: id,
        kind,
        source: "member-practice",
        status: "completed",
        eventId: info.eventId || null,
        xp: Math.max(0, Number(info.xp) || 0),
        minutes: info.kind === "write" ? 5 : 0,
        date: new Date().toLocaleDateString("en-CA"),
      });
    });
    await publishOfficialMetrics();
  } catch {
    window.LF.ui?.toast("Chưa đồng bộ lượt luyện vào Tổng quan. Tiến độ vẫn nằm trong khu tự học.", { icon: "info" });
  }
});

window.addEventListener("linguaflow:writing-sync", async ({ detail }) => {
  const id = memberId();
  if (!id || !detail?.promptId) return;
  try {
    await ready();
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

// Tab khác (ví dụ Tổng quan) vừa ghi dữ liệu → tính lại để hai khu không lệch.
window.addEventListener("storage", async (event) => {
  if (event.key !== "linguaflow.db.v1") return;
  // reload() chỉ đọc lại, không ghi → tránh vòng lặp storage event giữa hai tab.
  if (api.snapshot()) api.reload();
  publishOfficialMetrics();
});

publishOfficialMetrics();
