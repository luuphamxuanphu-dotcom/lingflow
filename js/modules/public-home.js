import { esc, href, icon } from "../ui.js";
import { learningArt, topicCover, skillArt } from "../components/learning-art.js";

/* Trang chủ khách — Design System v2 (css/design-system.css + css/responsive.css).
 * Bố cục landing đánh số section (cảm hứng studee.edu.vn) kết hợp khu học dạng ô
 * và thẻ bộ bài (cảm hứng venglish.org). Văn bản, ảnh và logo là của LinguaFlow. */

const levels = [
  ["A2", "Xây nền tảng", "Giao tiếp trong lớp và cuộc sống hằng ngày.", 25],
  ["B1", "Tự tin cộng tác", "Làm việc nhóm và chuẩn bị thực tập.", 50],
  ["B2", "Phát triển ý tưởng", "Thảo luận, trình bày và đọc có chọn lọc.", 75],
  ["C1", "Diễn đạt chuyên sâu", "Rèn ngôn ngữ học thuật ở nhịp độ cao hơn.", 100],
];

// [kỹ năng, icon, tiêu đề, mô tả, link bộ lọc trang bài học]
const features = [
  ["flashcards", "cards", "Flashcards lặp lại ngắt quãng", "Lật thẻ 3D, nghe phát âm, tự chấm Again/Hard/Good/Easy để hệ thống hẹn ngày ôn.", "flashcards"],
  ["dictation", "headphones", "Nghe chép chính tả", "Nghe từng câu, gõ lại và xem ngay từ đúng, sai, thiếu cùng transcript.", "dictation"],
  ["quiz", "checks", "Quiz giải thích ngay", "Mỗi câu trả lời có giải thích ngắn để hiểu vì sao đúng hoặc sai.", "quiz"],
  ["writing", "sparkles", "Luyện viết với AI", "Gạch chân lỗi, gợi ý câu tự nhiên hơn; bạn chọn Chấp nhận, Sửa hoặc Bỏ.", "writing"],
];

const zones = [
  ["flashcards", "cards", "Học từ vựng", "Bộ từ theo chủ đề", "?skill=flashcards"],
  ["dictation", "headphones", "Dictation", "Nghe và chép từng câu", "?skill=dictation"],
  ["quiz", "checks", "Luyện quiz", "Ngữ pháp, đọc hiểu", "?skill=quiz"],
  ["writing", "sparkles", "Luyện viết AI", "Cần tài khoản", "?skill=writing"],
  ["teacher", "layers", "Theo trình độ A2", "Bắt đầu nhẹ nhàng", "?level=A2"],
  ["teacher", "target", "Theo trình độ B1", "Học tập và công việc", "?level=B1"],
  ["teacher", "chart", "Theo trình độ B2", "Thảo luận, trình bày", "?level=B2"],
  ["teacher", "trophy", "Theo trình độ C1", "Học thuật chuyên sâu", "?level=C1"],
];

const published = (rows) => (Array.isArray(rows) ? rows : []).filter((row) => ["active", "published"].includes(row.status));

// Chỉ hiển thị học liệu đang dùng. Bản nháp của giảng viên không xuất hiện ở trang khách.
export function getHomeLessons(db, level) {
  const visible = (rows) => (Array.isArray(rows) ? rows : [])
    .filter((row) => row.level === level && ["active", "published"].includes(row.status));
  return [
    ["Bộ từ vựng", visible(db?.vocabSets)[0]],
    ["Bài nghe", visible(db?.listeningLessons)[0]],
    ["Quiz", visible(db?.quizzes)[0]],
  ];
}

// Số liệu thật từ Mock API (không bịa số người dùng).
export function getHomeStats(db) {
  return [
    ["bộ từ vựng", published(db?.vocabSets).length],
    ["thẻ flashcard", (Array.isArray(db?.flashcards) ? db.flashcards : []).length],
    ["bài nghe", published(db?.listeningLessons).length],
    ["bộ quiz", published(db?.quizzes).length],
  ];
}

const lessonsUrl = (query = "") => `${href("guest-lessons")}${query}`;
const kindSkill = { "Bộ từ vựng": "flashcards", "Bài nghe": "dictation", Quiz: "quiz" };

export function mountPublicHome(host, { db }) {
  const sample = (db?.flashcards || [])[0];
  host.innerHTML = `<div class="ds-page lf-home">
    <section class="ds-hero" aria-labelledby="home-title">
      <div>
        <span class="ds-eyebrow">Tiếng Anh cho sinh viên đại học</span>
        <h1 id="home-title">Học tiếng Anh <em class="ds-highlight">mỗi ngày</em>, tiến bộ thấy rõ.</h1>
        <p class="ds-hero-lead">Flashcards ghi nhớ lâu, nghe chép chính tả, quiz có giải thích và phản hồi bài viết. Giảng viên giao bài và theo dõi tiến độ trên cùng một hệ thống.</p>
        <div class="ds-actions">
          <a class="ds-btn ds-btn-primary" href="${href("register")}">Bắt đầu học miễn phí</a>
          <a class="ds-btn" href="${lessonsUrl()}">${icon("bookOpen")} Xem thư viện bài học</a>
        </div>
        <dl class="ds-stats">${getHomeStats(db).map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>
        <p class="ds-stats-note">Số liệu từ dữ liệu mẫu của nguyên mẫu.</p>
      </div>
      <figure class="ds-hero-visual" aria-hidden="true" style="margin:0">
        ${learningArt("home/penci-study-banner.jpg", { width: 1080, height: 720, eager: true })}
        <div class="ds-float ds-float-a"><span class="ds-icon-box ds-tone-flashcards">${icon("cards")}</span><span><strong lang="en">${esc(sample?.word || "routine")}</strong><small>${esc(sample?.phonetic || "")} · Ôn lại sau 1 ngày</small></span></div>
        <div class="ds-float ds-float-b"><span class="ds-wave"><i></i><i></i><i></i><i></i><i></i></span><span><strong>Dictation</strong><small>Câu 3/8 · đúng 92%</small></span></div>
      </figure>
    </section>

    <section class="ds-section" aria-labelledby="home-features">
      <div class="ds-section-head"><span class="ds-eyebrow"><b>(01)</b> Kỹ năng cốt lõi</span>
        <h2 id="home-features">Bốn cách luyện, một lộ trình</h2>
        <p>Mỗi kỹ năng có màu riêng để bạn nhận ra ngay mình đang ở đâu.</p></div>
      <div class="ds-feature-grid">${features.map(([tone, ic, title, text, skill]) => `<a class="ds-card ds-feature ds-tone-${tone}" href="${lessonsUrl(`?skill=${skill}`)}">
        <span class="ds-icon-box">${icon(ic)}</span><h3>${title}</h3><p>${text}</p><span class="ds-feature-link">Xem bài ${tone === "writing" ? "(cần tài khoản)" : ""} →</span></a>`).join("")}</div>
    </section>

    <section class="ds-section" aria-labelledby="home-levels">
      <div class="ds-section-head"><span class="ds-eyebrow"><b>(02)</b> Thang CEFR</span>
        <h2 id="home-levels">Bắt đầu từ trình độ của bạn</h2>
        <p>Chọn cấp độ để xem học liệu mẫu đang có.</p></div>
      <div class="ds-levels" role="group" aria-label="Chọn cấp độ">${levels.map(([level, title, text, pct]) => `<button type="button" class="ds-level" data-level="${level}" aria-pressed="false">
        <span class="ds-badge ds-badge-level">${level}</span><strong>${title}</strong><small>${text}</small><span class="ds-level-bar"><span style="width:${pct}%"></span></span></button>`).join("")}</div>
      <div class="ds-level-lessons" aria-live="polite"></div>
    </section>

    <section class="ds-section" aria-labelledby="home-zones">
      <div class="ds-section-head"><span class="ds-eyebrow"><b>(03)</b> Khu học</span>
        <h2 id="home-zones">Mọi khu học, ngay trên web</h2>
        <p>Vào thẳng kỹ năng hoặc trình độ bạn cần, không phải tìm.</p></div>
      <div class="ds-zone-grid">${zones.map(([tone, ic, title, sub, query]) => `<a class="ds-tile ds-tone-${tone}" href="${lessonsUrl(query)}"><span class="ds-icon-box">${icon(ic)}</span><span>${title}<small>${sub}</small></span></a>`).join("")}</div>
    </section>

    <section class="ds-section ds-split" aria-labelledby="home-teacher">
      <div><span class="ds-eyebrow"><b>(04)</b> Dành cho giảng viên</span>
        <h2 id="home-teacher" style="font-size:var(--ds-h2);font-weight:800;margin:8px 0 16px">Giao bài, chấm bài, xem tiến độ lớp</h2>
        <ul class="ds-checklist">
          <li>${icon("check")}<span>Tạo bộ từ, bài nghe và quiz theo chủ đề, cấp độ.</span></li>
          <li>${icon("check")}<span>Giao bài có hạn nộp, rubric và cho phép nộp muộn.</span></li>
          <li>${icon("check")}<span>Chấm bài viết; gợi ý AI chỉ là tham khảo, điểm chính thức do giảng viên quyết định.</span></li>
        </ul>
        <a class="ds-btn ds-btn-ink" href="${href("register")}">Dùng thử tài khoản giảng viên</a></div>
      <div class="ds-card ds-card-sticker ds-tone-teacher" aria-label="Minh họa bảng theo dõi lớp (dữ liệu mẫu)">
        <span class="ds-badge">${icon("users")} Lớp mẫu · dữ liệu demo</span>
        <div class="ds-mock-table" style="margin-top:16px">
          <div class="ds-mock-row"><span>Bài nghe: Planning a study session</span><strong>18/24 nộp</strong></div>
          <div class="ds-mock-row"><span>Quiz A2 · Polite requests</span><strong>TB 7.8</strong></div>
          <div class="ds-mock-row"><span>Bài viết: My study routine</span><strong>6 chờ chấm</strong></div>
        </div>
      </div>
    </section>

    <section class="ds-section" aria-labelledby="home-faq">
      <div class="ds-section-head"><span class="ds-eyebrow"><b>(05)</b> Hỏi đáp</span><h2 id="home-faq">Câu hỏi thường gặp</h2></div>
      <div class="ds-faq">
        <details><summary>Tôi có thể học thử trước khi đăng ký không?</summary><p>Có. Thư viện bài học mở flashcard và quiz mẫu; kết quả học thử không được lưu.</p></details>
        <details><summary>Lịch ôn flashcard được tính thế nào?</summary><p>Sau mỗi thẻ bạn tự chấm Again, Hard, Good hoặc Easy. Hệ thống dời ngày ôn tiếp theo dựa trên lựa chọn đó (bộ lập lịch đơn giản, lấy ý tưởng từ SM-2).</p></details>
        <details><summary>Tiến độ của tôi được lưu ở đâu?</summary><p>Trong nguyên mẫu này, tiến độ nằm trong LocalStorage của trình duyệt bạn đang dùng.</p></details>
        <details><summary>Phản hồi bài viết bằng AI có thay điểm của giảng viên không?</summary><p>Không. Gợi ý AI chỉ để tham khảo; bạn chọn chấp nhận, sửa hoặc bỏ, và điểm chính thức vẫn do giảng viên chấm.</p></details>
      </div>
    </section>

    <section class="ds-cta" aria-labelledby="home-cta">
      <div><h2 id="home-cta">Bài đầu tiên chỉ mất 5 phút.</h2><p>Chọn một bài trong thư viện hoặc tạo tài khoản để lưu hành trình của bạn.</p></div>
      <div class="ds-actions"><a class="ds-btn" href="${lessonsUrl()}">Xem bài học</a><a class="ds-btn ds-btn-lime" href="${href("register")}">Tạo tài khoản</a></div>
    </section>
  </div>`;

  const levelButtons = [...host.querySelectorAll("[data-level]")];
  const lessonHost = host.querySelector(".ds-level-lessons");
  function showLevel(level) {
    levelButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.level === level)));
    const lessons = getHomeLessons(db, level).filter(([, lesson]) => lesson);
    lessonHost.innerHTML = lessons.length
      ? `<ul class="ds-lesson-grid">${lessons.map(([kind, lesson]) => `<li class="ds-card ds-lesson ds-tone-${kindSkill[kind]}">
          <div class="ds-lesson-cover">${topicCover(lesson.topicId) || skillArt(kindSkill[kind] === "dictation" ? "video" : kindSkill[kind])}<span class="ds-badge ds-badge-level">${esc(level)}</span></div>
          <div class="ds-lesson-body"><span><span class="ds-badge">${kind}</span></span><h3>${esc(lesson.title)}</h3>
          <div class="ds-lesson-meta"><span>Dữ liệu mẫu</span><a href="${lessonsUrl(`?level=${encodeURIComponent(level)}&skill=${kindSkill[kind]}`)}">Xem bài →</a></div></div></li>`).join("")}</ul>`
      : `<div class="ds-state" role="status"><h3>Chưa có học liệu mẫu cấp ${esc(level)}</h3><p>Thử cấp độ khác hoặc quay lại sau khi giảng viên công bố bài mới.</p><a class="ds-btn" href="${lessonsUrl()}">Xem tất cả bài</a></div>`;
  }
  levelButtons.forEach((button) => { button.onclick = () => showLevel(button.dataset.level); });
  showLevel("A2");
}
