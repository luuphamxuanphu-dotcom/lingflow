/* Cầu nối mỏng với phiên sinh viên của ứng dụng chính; dữ liệu học demo vẫn tách riêng. */
(function () {
  const mainUrl = "student-dashboard.html";
  const deny = (message) => {
    document.documentElement.dataset.memberAccess = "denied";
    document.addEventListener("DOMContentLoaded", () => {
      const app = document.getElementById("app");
      if (!app) return;
      app.innerHTML = `<main class="member-gate card" role="alert"><h1>Chưa mở được trải nghiệm</h1><p>${message}</p><a class="btn btn-primary" href="${mainUrl}">Mở hệ thống học tập</a></main>`;
    }, { once: true });
  };
  try {
    const session = JSON.parse(sessionStorage.getItem("linguaflow.session") || "null");
    const db = JSON.parse(localStorage.getItem("linguaflow.db.v1") || "null");
    const user = db?.users?.find((item) => item.id === session?.id && item.status === "active");
    if (!user || user.role !== "student") {
      deny("Hãy đăng nhập bằng tài khoản sinh viên trong LinguaFlow chính. Trải nghiệm này không tự cấp quyền hoặc tự chọn tài khoản.");
      return;
    }
    window.LF_MEMBER_USER_ID = String(user.id);
    const key = `linguaflow.member.v1:${user.id}`;
    let memberState = null;
    try { memberState = JSON.parse(localStorage.getItem(key) || "null"); } catch (error) { memberState = null; }
    if (!memberState?.profile) {
      memberState = {
        profile: {
          name: user.name,
          goal: "daily",
          level: user.level || "B1",
          selfLevel: user.level || "B1",
          interests: ["travel", "food"],
          minutes: 20,
          style: "visual",
          placementDone: true
        },
        progress: null
      };
    } else {
      memberState.profile.name = user.name;
      memberState.profile.level ||= user.level || "B1";
    }
    delete memberState.profile.ageGroup;
    localStorage.setItem(key, JSON.stringify(memberState));
    document.documentElement.dataset.memberAccess = "allowed";
  } catch (error) {
    deny("Không đọc được phiên học tập trên trình duyệt này. Hãy quay về trang chính rồi thử lại.");
  }
})();
