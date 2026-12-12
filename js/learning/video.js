import { skillBanner } from "../components/learning-art.js";
import { mountVideoPractice } from "./video-practice.js";
import {
  $,
  $$,
  esc,
  options,
  empty,
  toast,
  showModal,
  field,
  href,
  icon,
  progress as progressLine,
} from "../ui.js";
import {
  mountVideoPlayer,
  transcriptMarkup,
} from "../components/video-player.js?v=20261204-word-cue";
import { openVideoVocabulary } from "./video-vocabulary.js";
import { mountVideoWordCard } from "./video-word-card.js";
import { approximateWordIndex } from "../domain/video-word-timing.js";
import { mountTranscriptSearch } from "./video-transcript-search.js";
import {
  addWatchSample,
  gradeVideo,
  saveVideoProgress,
  youtubeVideoId,
} from "../domain/video.js";
import { formatVideoDuration } from "../domain/video-time.js";
import { applySourcePolicy } from "../domain/content-sources.js";
import { syncVideoBackend } from "../services/video-backend.js";
// A small verified map keeps thumbnails visible in older LocalStorage catalogs too.
const verifiedYoutubeVideos = {
  "Ghosting hurts so much! ⏲️ 6 Minute English": "https://www.youtube.com/watch?v=f2FlKi3GNvQ",
  "A win for Spain's far right? | Learning English from the News": "https://www.youtube.com/watch?v=Y8AsgoNhAv8",
  "Election victory for Spain's Conservatives | Learning English from the News": "https://www.youtube.com/watch?v=Y8AsgoNhAv8",
  "🫖🧋🥛How do you take your tea? | Improve your listening with Real Easy English": "https://www.youtube.com/watch?v=KLf25wR7bNQ",
  "Is Gen Z getting less intelligent? ⏲️ 6 Minute English": "https://www.youtube.com/watch?v=Q0Cgk4kKDfQ",
  "COP31 talks end with no agreement | Learning English from the News": "https://www.youtube.com/watch?v=ssEOLoy8hcw",
  "🌪️ How climate change affects tropical storms | Weather words": "https://www.youtube.com/watch?v=HluezYEss_E",
  "English Level Test: B1, B2, C1, C2 Level (12 Questions Only)": "https://www.youtube.com/watch?v=GE8qKjV2fpU",
  "The mystery behind one of the world’s deadliest diseases - Cella Wright": "https://www.youtube.com/watch?v=y5uNG-0_HpA",
  "5,000,000 - Q&A": "https://www.youtube.com/watch?v=nx4V9Uh_FW0",
};
export function videos({ api, user, cleanup, sharedLibrary }) {
  const root = $("#content");
  let practice;
  let wordCard;
  let player,
    lesson,
    watched = [],
    lastTime = null,
    lastWall = 0,
    pending = null,
    dirty = false,
    exercise,
    disposed = false,
    opening = 0;
  let channel = "";
  root.innerHTML =
    `<div id="video-library-view" class="video-library-view">` +
    skillBanner({
      skill: "video",
      label: "Học qua video",
      title: "Học tiếng Anh qua video",
      description: "Xem theo từng câu, đọc transcript và luyện chép hoặc nói nhại.",
    }) +
    `<p id="video-storage-status" class="small muted" role="status">Tiến độ được lưu trên thiết bị. Đang kiểm tra máy chủ đồng bộ…</p>`
    + `<div id="video-resume"></div>
    <div class="toolbar video-filters"><input id="video-search" type="search" aria-label="Tìm video" placeholder="Tìm video…"><select id="video-level" aria-label="Cấp độ"><option value="">Mọi cấp độ</option>${options(["A2", "B1", "B2", "C1"])}</select><select id="video-topic" aria-label="Chủ đề"><option value="">Mọi chủ đề</option>${options(api.snapshot().topics.filter((t) => t.status === "active"))}</select><select id="video-scope" aria-label="Danh sách video"><option value="">Tất cả video</option><option value="saved">Đã lưu</option><option value="learning">Đang học</option></select><button class="btn" id="video-clear">Xóa bộ lọc</button></div>
    <div class="channel-pills" id="video-channels" role="group" aria-label="Lọc theo kênh"></div>
    <div class="video-section-head"><h2>Video của bạn</h2><span class="badge gray" id="video-count"></span></div>
    <div id="video-library" class="video-library"></div><section class="video-added-library" id="video-added-library" hidden aria-labelledby="video-added-title"><div class="video-section-head"><h2 id="video-added-title">Video đã thêm</h2><span class="badge gray" id="video-added-count"></span></div><div id="video-added-list" class="video-library"></div></section>
    <section class="video-recommendations" aria-labelledby="video-recommendations-title"><h2 id="video-recommendations-title">Khám phá video</h2><p class="small muted">Thêm video YouTube vào thư viện riêng để lưu trên máy chủ cục bộ. Phân tích phụ đề chưa được tích hợp.</p><div id="video-recommendations"></div></section></div>
    <div id="video-study" class="video-study" hidden></div>`;
  const progress = () =>
    api
      .snapshot()
      .videoProgress.find(
        (p) => p.studentId === user.id && p.lessonId === lesson?.id,
      );
  const channelOf = (item) =>
    item.channelName ||
    (youtubeVideoId(item.sourceUrl) ? "YouTube" : "LinguaFlow");
  const percentOf = (item, p) =>
    Math.min(
      100,
      Math.round(
        ((p?.watchedSeconds?.length || 0) /
          Math.max(1, Math.floor(item.duration_sec))) *
          100,
      ),
    );
  const parseDuration = (text) => String(text || "").split(":").reduce((total, part) => total * 60 + Number(part || 0), 0);
  function thumbMarkup(item) {
    const id = youtubeVideoId(item.sourceUrl);
    return `<div class="video-thumb">${id ? `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" width="480" height="270" onerror="this.hidden=true">` : ""}<span class="video-thumb-play" aria-hidden="true">${icon("play")}</span><span class="video-thumb-level">${esc(item.level)}</span><span class="video-thumb-time">${formatVideoDuration(item.duration_sec)}</span></div>`;
  }
  function renderChannels() {
    const labels = [
      ...new Set(
        api
          .snapshot()
          .videoLessons.filter((item) => item.status === "active")
          .map(channelOf),
      ),
    ];
    $("#video-channels").innerHTML =
      `<button type="button" class="channel-pill" data-channel="" aria-pressed="${channel === ""}">Tất cả</button>` +
      labels
        .map(
          (label) =>
            `<button type="button" class="channel-pill" data-channel="${esc(label)}" aria-pressed="${channel === label}">${esc(label)}</button>`,
        )
        .join("");
    $$("#video-channels .channel-pill", root).forEach(
      (button) =>
        (button.onclick = () => {
          channel = button.dataset.channel;
          renderChannels();
          list();
        }),
    );
  }
  function resumeLesson() {
    const db = api.snapshot();
    const rows = db.videoProgress
      .filter(
        (p) =>
          p.studentId === user.id &&
          p.status === "in_progress" &&
          (p.position > 0 || p.watchedSeconds?.length),
      )
      .sort((a, b) =>
        String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")),
      );
    for (const p of rows) {
      const found = db.videoLessons.find(
        (item) => item.id === p.lessonId && item.status === "active",
      );
      if (found) return { p, item: found };
    }
    return null;
  }
  function renderResume() {
    const host = $("#video-resume"),
      current = resumeLesson();
    if (!current) {
      host.innerHTML = "";
      return;
    }
    const percent = percentOf(current.item, current.p),
      topic = api
        .snapshot()
        .topics.find((t) => t.id === current.item.topicId)?.name,
      yt = youtubeVideoId(current.item.sourceUrl);
    host.innerHTML = `<section class="resume-card" aria-label="Video đang xem dở"><div class="resume-art">${yt ? `<img src="https://i.ytimg.com/vi/${yt}/hqdefault.jpg" alt="" loading="lazy" onerror="this.hidden=true">` : ""}<span class="resume-play" aria-hidden="true">${icon("play")}</span></div><div class="resume-body"><p class="eyebrow">Đang xem dở</p><h2>${esc(current.item.title)}</h2><p class="small">${esc(topic || "Video bài học")} · ${esc(current.item.level)} · ${current.item.segments.length} câu · đã xem ${percent}%</p>${progressLine(percent, "Tiến độ video đang học")}</div><button class="btn resume-cta" data-resume-open="${current.item.id}">Xem tiếp ${icon("arrow-right")}</button></section>`;
    $("[data-resume-open]", host).onclick = () =>
      open(Number(current.item.id));
  }
  function list() {
    const db = api.snapshot(),
      term = $("#video-search").value.trim().toLowerCase(),
      scope = $("#video-scope").value;
    const rows = db.videoLessons.filter(
      (item) =>
        item.status === "active" &&
        (!channel || channelOf(item) === channel) &&
        (!scope ||
          db.videoProgress.some(
            (p) =>
              p.studentId === user.id &&
              p.lessonId === item.id &&
              (scope === "saved"
                ? p.bookmarked
                : p.status === "in_progress" &&
                  (p.position > 0 || p.exercise)),
          )) &&
        (!$("#video-level").value || item.level === $("#video-level").value) &&
        (!$("#video-topic").value ||
          item.topicId === Number($("#video-topic").value)) &&
        `${item.title} ${item.description}`.toLowerCase().includes(term),
    );
    $("#video-count").textContent = `${rows.length} video`;
    const shelves = [...new Set(rows.map(channelOf))].map((name) => {
      const videos = rows.filter((item) => channelOf(item) === name);
      return `<section class="video-library-shelf"><div class="video-section-head"><h3>${esc(name)}</h3><span class="small muted">${videos.length} video</span></div><div class="video-shelf-track">${videos.map((item) => {
        const p = db.videoProgress.find((row) => row.studentId === user.id && row.lessonId === item.id);
        const percent = percentOf(item, p);
        const topic = db.topics.find((t) => t.id === item.topicId)?.name;
        return `<article class="card video-tile">${thumbMarkup(item)}<div class="video-tile-body"><h2>${esc(item.title)}</h2><p class="video-tile-sub">${item.segments.length} câu · ${esc(topic || "Video bài học")} · <span class="video-tile-progress">${p?.status === "completed" ? "Đã hoàn thành" : `Đã xem ${percent}%`}</span></p><progress max="100" value="${percent}" aria-label="Tiến độ ${esc(item.title)}"></progress><div class="video-tile-actions"><button class="btn primary sm" data-open-video="${item.id}">${p?.status === "in_progress" ? "Học tiếp" : "Bắt đầu học"}</button><button class="btn sm" data-bookmark="${item.id}" aria-pressed="${Boolean(p?.bookmarked)}">${p?.bookmarked ? "Bỏ lưu" : "Lưu video"}</button></div></div></article>`;
      }).join("")}</div></section>`;
    }).join("");
    $("#video-library").innerHTML = rows.length
      ? shelves
      : empty(
          "Chưa có video phù hợp",
          "Xóa bộ lọc hoặc chờ giảng viên công bố bài học.",
        );
    $$("[data-bookmark]", root).forEach(button => button.onclick = async () => {
      button.disabled = true;
      try {
        await api.transaction((db, put) => {
          const lessonId = Number(button.dataset.bookmark);
          const old = db.videoProgress.find(p => p.studentId === user.id && p.lessonId === lessonId);
          put("videoProgress", { ...old, studentId: user.id, lessonId,
            watchedSeconds: old?.watchedSeconds || [], position: old?.position || 0,
            status: old?.status || "saved", bookmarked: !old?.bookmarked });
        });
        await syncVideoBackend(api, user).catch(() => {});
        list();
        renderResume();
      } catch (error) { toast(error.message); button.disabled = false; }
    });
    $$("[data-open-video]", root).forEach(
      (b) => (b.onclick = () => open(Number(b.dataset.openVideo))),
    );
    // Áp kiểm duyệt từ trang Nguồn học liệu: kênh tắt và video ẩn bị loại khỏi danh mục.
    renderRecommendations(sharedLibrary ?? applySourcePolicy(db.videoRecommendations, db));
    renderAddedVideos();
  }
  function renderRecommendations(catalog) {
    const host = $("#video-recommendations");
    if (!catalog?.channels) { host.innerHTML = empty("Chưa tải được danh mục tham khảo", "Thử tải lại trang khi có mạng."); return; }
    const thumb = (url, title) => {
      const id = youtubeVideoId(url || verifiedYoutubeVideos[title]);
      return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : "";
    };
    const videoCard = (video, channelName, channelId, index) => {
      const [duration, rawTitle, rawUrl] = video;
      const title = rawTitle === "A win for Spain's far right? | Learning English from the News" ? "Election victory for Spain's Conservatives | Learning English from the News" : rawTitle;
      const url = rawUrl || verifiedYoutubeVideos[rawTitle] || "";
      const image = thumb(url, rawTitle);
      return `<article class="video-recommendation-card"><div class="video-recommendation-art"><span class="video-recommendation-placeholder" aria-label="${image ? "Đang tải ảnh bìa YouTube" : "Chưa có ảnh bìa YouTube cho video này"}">${icon("video")}<small>${image ? "Đang tải ảnh bìa YouTube" : "Ảnh bìa sẽ hiện khi có liên kết video"}</small></span>${image ? `<img src="${esc(image)}" alt="Ảnh bìa: ${esc(title)}" loading="lazy" onerror="this.hidden=true">` : ""}<span class="video-recommendation-duration">${esc(duration)}</span><button class="btn primary video-recommendation-add" type="button" data-add-recommended="${esc(channelName)}" data-title="${esc(title)}" data-duration="${esc(duration)}" data-url="${esc(url)}" data-index="${index}">+ Thêm vào LinguaFlow</button></div><div class="video-recommendation-card-copy"><h3>${esc(title)}</h3><p>${esc(channelName)}</p></div></article>`;
    };
    const rows = catalog.channels.map((item, index) => `<section class="video-recommendation-channel" aria-labelledby="video-recommendation-channel-${index}"><div class="video-recommendation-channel-head"><div class="video-recommendation-brand"><span class="video-recommendation-avatar" aria-hidden="true">${item.avatar ? `<img src="${esc(item.avatar)}" alt="" width="32" height="32" loading="lazy">` : esc(item.name.slice(0, 1))}</span><h3 id="video-recommendation-channel-${index}">${esc(item.name)}</h3></div><button type="button" class="video-recommendation-scroll" data-scroll-channel="${index}" aria-label="Xem thêm video từ ${esc(item.name)}">Xem tất cả ${icon("arrow-right")}</button></div><div class="video-recommendation-track" id="video-recommendation-track-${index}">${item.videos.map((video, videoIndex) => videoCard(video, item.name, item.youtubeChannelId, `${index}-${videoIndex}`)).join("")}</div></section>`).join("");
    const recommended = catalog.recommendations.map((item, index) => videoCard([item.duration, item.title], item.channel || "Đề xuất", "", `recommended-${index}`)).join("");
    host.innerHTML = rows + `<section class="video-recommendation-channel"><div class="video-recommendation-channel-head"><div class="video-recommendation-brand"><span class="video-recommendation-avatar" aria-hidden="true">★</span><h3>Đề xuất cho bạn</h3></div></div><div class="video-recommendation-track">${recommended}</div></section>`;
    $$('[data-scroll-channel]', host).forEach((button) => button.onclick = () => $(`#video-recommendation-track-${button.dataset.scrollChannel}`, host)?.scrollBy({ left: 640, behavior: "smooth" }));
    $$('[data-add-recommended]', host).forEach((button) => button.onclick = () => openRecommendationModal(button));
  }
  function openRecommendationModal(button) {
    const title = button.dataset.title;
    const url = button.dataset.url;
    showModal("Thêm video của bạn", `<p class="video-add-modal-subtitle">Video cần có phụ đề tiếng Anh để học được. Phân tích phụ đề chưa được tích hợp.</p><div class="video-add-tabs" role="tablist" aria-label="Cách thêm video"><button class="active" type="button" role="tab" aria-selected="true">${icon("video")} Nhập liên kết YouTube</button><button type="button" role="tab" aria-selected="false" data-development>Chia sẻ từ YouTube</button></div>${field("title", "Tên video", title, "text", 'required maxlength="120"')}<label>Dán liên kết video<input name="sourceUrl" type="url" value="${esc(url)}" placeholder="https://www.youtube.com/watch?v=..." required maxlength="1000"></label><p class="small muted">Video thuộc thư viện tài khoản demo. Khi máy chủ cục bộ hoạt động, dữ liệu lưu trong tệp riêng trên máy này. Nguồn: ${esc(button.dataset.addRecommended)}.</p>`, async (data) => {
      const youtubeId = youtubeVideoId(data.sourceUrl);
      if (!youtubeId) throw Error("Hãy nhập liên kết YouTube HTTPS hợp lệ.");
      const snapshot = api.snapshot();
      if (snapshot.personalVideoLibrary.some((item) => item.studentId === user.id && item.youtubeId === youtubeId)) throw Error("Video này đã có trong thư viện của bạn.");
      await api.save("personalVideoLibrary", {
        studentId: user.id,
        title: String(data.title || "").trim(),
        sourceUrl: `https://www.youtube.com/watch?v=${youtubeId}`,
        youtubeId,
        channelName: button.dataset.addRecommended,
        durationSec: parseDuration(button.dataset.duration),
        analysisStatus: "not_started",
      });
      await syncVideoBackend(api, user).catch(() => {});
      renderAddedVideos();
      toast("Đã lưu video vào thư viện riêng. Phân tích phụ đề đang phát triển.");
    }, "Thêm video");
    const tabs = $$('.video-add-tabs [role="tab"]');
    tabs.forEach((tab) => tab.onclick = () => {
      if (tab.hasAttribute("data-development")) { toast("Tính năng đang phát triển."); return; }
      tabs.forEach((item) => { item.classList.toggle("active", item === tab); item.setAttribute("aria-selected", String(item === tab)); });
    });
  }
  function renderAddedVideos() {
    const host = $("#video-added-library");
    if (!host) return;
    const items = api.snapshot().personalVideoLibrary.filter((item) => item.studentId === user.id);
    host.hidden = !items.length;
    $("#video-added-count").textContent = `${items.length} video`;
    $("#video-added-list").innerHTML = items.map((item) => `<article class="card video-tile"><div class="video-thumb"><img src="https://i.ytimg.com/vi/${esc(item.youtubeId)}/hqdefault.jpg" alt="Ảnh bìa: ${esc(item.title)}" loading="lazy" onerror="this.hidden=true"><span class="video-thumb-level">${esc(item.channelName)}</span></div><div class="video-tile-body"><h2>${esc(item.title)}</h2><p class="video-tile-sub">${item.position ? "Đã lưu vị trí xem" : "Đã lưu riêng"} · Chưa có transcript</p><div class="video-tile-actions"><button type="button" class="btn primary sm" data-open-personal="${esc(item.youtubeId)}">${item.position ? "Xem tiếp" : "Xem video"}</button><button type="button" class="btn sm" data-development>Phân tích phụ đề</button></div></div></article>`).join("");
    $$('[data-development]', host).forEach((button) => button.onclick = () => toast("Tính năng đang phát triển."));
    $$('[data-open-personal]', host).forEach((button) => button.onclick = () => open(`yt:${button.dataset.openPersonal}`));
  }
  function updateMeter() {
    if (!lesson || !$("#video-meter")) return;
    const percent = Math.min(
      100,
      Math.round(
        (watched.length / Math.max(1, Math.floor(lesson.duration_sec))) * 100,
      ),
    );
    $("#video-meter").textContent =
      (lesson.personalVideo
        ? `Đã xem ${percent}% · Vị trí được lưu trên máy chủ cục bộ.`
        : `Đã xem ${percent}% · ${progress()?.status === "completed" ? "Hoàn thành" : "Xem ít nhất 80% và làm đúng toàn bộ bài tập để hoàn thành."}`);
    if ($("#video-meter-bar")) $("#video-meter-bar").value = percent;
  }
  async function save() {
    if (pending) return pending;
    if (!lesson || !dirty) return;
    const id = lesson.id,
      snapshot = [...watched],
      pos = player?.video.currentTime || 0,
      result = exercise;
    dirty = false;
    if ($("#video-save-state"))
      $("#video-save-state").textContent = "Đang lưu tiến độ…";
    pending = lesson.personalVideo
      ? api.save("personalVideoLibrary", {
          ...api.snapshot().personalVideoLibrary.find((item) => item.studentId === user.id && item.youtubeId === lesson.personalYoutubeId),
          position: pos,
          watchedSeconds: snapshot,
          updatedAt: new Date().toISOString(),
        }).then(() => syncVideoBackend(api, user).catch(() => false))
      : api
      .transaction((db, put) =>
        saveVideoProgress(db, put, {
          studentId: user.id,
          lessonId: id,
          watchedSeconds: snapshot,
          position: pos,
          exercise: result,
          day: new Date().toLocaleDateString("en-CA"),
        }),
      )
      .then(() => syncVideoBackend(api, user).catch(() => false))
      .then(() => {
        if (!disposed) {
          $("#video-save-state").textContent = "Đã lưu tiến độ";
          updateMeter();
          if (lesson.personalVideo) renderAddedVideos();
          else updateVisibleLessonProgress(id, snapshot, pos);
        }
      })
      .catch((error) => {
        dirty = true;
        if (!disposed)
          $("#video-save-state").textContent =
            `Chưa lưu: ${error.message} Bấm Lưu tiến độ để thử lại.`;
        throw error;
      })
      .finally(() => (pending = null));
    return pending;
  }
  function updateVisibleLessonProgress(id, seconds, position) {
    const button = $(`[data-open-video="${id}"]`, root);
    const tile = button?.closest(".video-tile");
    if (!tile) return;
    const item = api.snapshot().videoLessons.find((row) => row.id === id);
    const percent = item ? percentOf(item, { watchedSeconds: seconds }) : 0;
    const label = $(".video-tile-progress", tile);
    if (label) label.textContent = `Đã xem ${percent}%`;
    const progressBar = $("progress", tile);
    if (progressBar) progressBar.value = percent;
    if (button) button.textContent = position > 0 ? "Học tiếp" : "Bắt đầu học";
  }
  async function open(id) {
    if (opening) return;
    opening = 1;
    try {
      if (dirty || pending) await save();
      practice?.dispose();
      wordCard?.dispose();
      player?.dispose();
      const personalId = typeof id === "string" && id.startsWith("yt:") ? id.slice(3) : null;
      const personal = personalId && api.snapshot().personalVideoLibrary.find((item) => item.studentId === user.id && item.youtubeId === personalId);
      lesson = personal ? {
        id: 1000000000 + [...personal.youtubeId].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) % 1000000000, 7),
        title: personal.title, sourceUrl: personal.sourceUrl, sourceCredit: "Video YouTube do bạn thêm. Transcript và bài luyện chưa được cung cấp.",
        channelName: personal.channelName, level: "A2", duration_sec: Math.max(1, personal.durationSec || 1),
        segments: [], questions: [], personalVideo: true, personalYoutubeId: personal.youtubeId,
      } : api.snapshot().videoLessons.find((l) => l.id === id && l.status === "active");
      if (!lesson) throw Error("Video chưa công bố hoặc đã lưu trữ.");
      const old = lesson.personalVideo ? personal : progress();
      watched = [...(old?.watchedSeconds || [])];
      exercise = old?.exercise;
      lastTime = null;
      $("#video-study").innerHTML =
        `<section class="video-lesson"><div class="lesson-breadcrumb"><button class="back-link" type="button" id="video-back">← Thư viện video</button></div><div class="lesson-head"><div class="lesson-title"><h2 id="video-title" tabindex="-1">${esc(lesson.title)}</h2><p class="small muted">${esc(channelOf(lesson))} · ${esc(lesson.level)} · ${lesson.personalVideo ? "Chưa có transcript" : `${lesson.segments.length} câu`} · ${formatVideoDuration(lesson.duration_sec)}</p></div><a class="btn sm" href="${href("student-flashcard")}">Mở Cần ôn</a></div><div class="lesson-progress"><span id="video-meter" role="status"></span><progress id="video-meter-bar" max="100" value="0" aria-label="Tiến độ bài học"></progress></div><div class="video-layout"><div class="stack"><section class="card player-card"><div id="video-player"></div><p class="small muted player-credit">${esc(lesson.sourceCredit)}</p><div class="row"><button class="btn" id="save-video">Lưu tiến độ</button><span id="video-save-state" role="status">Tiến độ tự lưu định kỳ và khi tạm dừng.</span></div><section id="video-word-card" class="video-word-card" aria-label="Tra từ nhanh" hidden></section></section><details class="card video-saved-details"><summary>Từ đã lưu từ video</summary><div id="video-saved-words"></div></details></div><section class="card lesson-side"><div id="video-practice"></div><div class="video-transcript" id="video-transcript"><div class="transcript-head"><div class="row between"><h3>Transcript tương tác</h3><div class="row transcript-tools"><label class="inline-check"><input type="checkbox" id="video-autoscroll" checked> Tự cuộn</label><button type="button" class="btn sm" id="toggle-video-translation" aria-pressed="true">Ẩn bản dịch</button></div></div><div class="transcript-lookup"><label class="sr-only" for="video-lookup-text">Tra từ hoặc cụm từ</label><input id="video-lookup-text" maxlength="80" placeholder="Tra từ hoặc cụm từ, ví dụ: on time"><button type="button" class="btn sm" id="lookup-text">Tra cứu</button><button type="button" class="btn sm" id="lookup-selection">Tra cụm đã chọn</button></div><p class="small">Bôi đen cụm từ trong câu tiếng Anh, sau đó bấm Tra cụm đã chọn.</p></div><div class="video-transcript-search"><label for="video-transcript-search">Tìm trong transcript</label><input id="video-transcript-search" data-transcript-search type="search" maxlength="80" placeholder="Tìm câu tiếng Anh hoặc bản dịch"><button type="button" class="btn sm" data-search-previous aria-label="Câu khớp trước" disabled>← Trước</button><button type="button" class="btn sm" data-search-next aria-label="Câu khớp tiếp" disabled>Tiếp →</button><span class="small muted" data-search-status role="status"></span></div><p class="muted">Bấm mốc để nghe lại; bấm từ để xem nghĩa. Từ được tô theo nhịp ước lượng từ mốc câu.</p>${transcriptMarkup(lesson)}</div></section></div><details class="card mt video-exercises-details"><summary>Kiểm tra mức độ hiểu</summary><p>Chọn đáp án để xem giải thích; dùng Làm lại nếu muốn luyện thêm.</p><form id="video-exercises">${lesson.questions.map((q) => `<fieldset><legend>${esc(q.question)}</legend>${q.type === "mcq" ? q.options.map((o, i) => `<label class="video-option"><input type="radio" name="q${q.id}" value="${i}" required> ${esc(o)}</label>`).join("") : `<label>Từ còn thiếu<input name="q${q.id}" required maxlength="160" autocomplete="off"></label>`}<div data-explain="${q.id}" aria-live="polite"></div></fieldset>`).join("")}<p id="video-exercise-error" class="error-note" role="alert"></p><button class="btn primary" type="submit">Chấm & lưu bài tập</button> <button class="btn" type="reset">Làm lại</button><p id="video-score" role="status"></p></form></details></section></section>`;
      $("#video-library-view").hidden = true;
      $("#video-study").hidden = false;
      $("#video-back").onclick = () => closeStudy();
      $("#video-title").focus({ preventScroll: true });
      $("#video-study").scrollIntoView({ behavior: "smooth", block: "start" });
      player = mountVideoPlayer($("#video-player"), lesson, {
        position: old?.position || 0,
        onPause: () => save().catch(() => {}),
        onSample: (v) => {
          const now = performance.now();
          if (
            lastTime !== null &&
            !document.hidden &&
            !v.seeking &&
            !v.paused &&
            !v.ended
          )
            watched = addWatchSample(
              watched,
              lastTime,
              v.currentTime,
              (now - lastWall) / 1000,
              v.playbackRate,
              true,
            );
          if (lastTime !== v.currentTime) {
            dirty = true;
          }
          lastTime = v.seeking || v.paused || v.ended ? null : v.currentTime;
          lastWall = now;
          updateMeter();
        },
      });
      if (lesson.personalVideo) {
        $("#video-practice").innerHTML = '<div class="video-personal-notice"><strong>Video đã thêm</strong><p>Video phát được. Transcript, bản dịch và bài luyện chưa được cung cấp.</p><button type="button" class="btn sm" data-development>Phân tích phụ đề</button></div>';
        $("[data-development]", $("#video-practice")).onclick = () => toast("Tính năng đang phát triển.");
        $("#video-transcript").innerHTML = '<p class="muted">Transcript sẽ xuất hiện khi có phụ đề được phép sử dụng.</p>';
        $("#video-study .card.mt")?.remove();
        $("#save-video").onclick = () => save().catch((error) => toast(error.message));
        updateMeter();
        return;
      }
      wordCard = mountVideoWordCard($("#video-word-card"), { api, user, lessonId: lesson.id, onSaved: savedWords });
      if (!lesson.personalVideo) {
        mountTranscriptSearch($("#video-transcript"), lesson, player);
        practice = mountVideoPractice($("#video-practice"), { api, user, lesson, player, transcript: $("#video-transcript") });
      }
      let lastCue = -1;
      $("#video-player").addEventListener("videocue", e => {
        if (e.detail !== lastCue && e.detail >= 0 && $("#video-autoscroll").checked) {
          const cue = $("[data-cue='" + e.detail + "']", root);
          const container = cue.closest(".video-transcript");
          container.scrollTop += cue.getBoundingClientRect().top - container.getBoundingClientRect().top - 90;
        }
        lastCue = e.detail;
      });
      let speakingWord;
      $("#video-player").addEventListener("videocue", (e) => {
        $$("[data-cue]", root).forEach((el) => {
          el.classList.toggle("current", Number(el.dataset.cue) === e.detail);
          el.setAttribute(
            "aria-current",
            Number(el.dataset.cue) === e.detail ? "true" : "false",
          );
        });
        const segment = lesson.segments[e.detail];
        const wordIndex = approximateWordIndex(segment, player.video.currentTime);
        const nextWord = wordIndex < 0 ? null :
          $( `[data-cue='${e.detail}'] [data-word-index='${wordIndex}']`, root);
        if (speakingWord !== nextWord) {
          speakingWord?.classList.remove("speaking-word");
          nextWord?.classList.add("speaking-word");
          speakingWord = nextWord;
        }
      });
      $$("[data-seek]", root).forEach(
        (b) => (b.onclick = () => player.seek(Number(b.dataset.seek))),
      );
      $$("[data-video-word]", root).forEach(
        (b) => (b.onclick = () => {
          try { wordCard.open(b.dataset.videoWord); }
          catch (error) { toast(error.message); }
        }),
      );
      $("#lookup-text").onclick = () => lookup($("#video-lookup-text").value);
      $("#lookup-selection").onmousedown = event => event.preventDefault();
      $("#lookup-selection").onclick = () => {
        const selection = window.getSelection();
        const range = selection?.rangeCount ? selection.getRangeAt(0) : null;
        const cue = selection?.anchorNode?.parentElement?.closest("[data-cue]");
        const english = cue?.querySelector("p");
        if (!range || !english?.contains(range.startContainer) || !english.contains(range.endContainer)) {
          toast("Chọn một cụm trong cùng câu tiếng Anh.");
          return;
        }
        lookup(selection.toString());
      };
      $("#toggle-video-translation").onclick = (e) => {
        const visible = e.currentTarget.getAttribute("aria-pressed") !== "true";
        e.currentTarget.setAttribute("aria-pressed", visible);
        e.currentTarget.textContent = visible ? "Ẩn bản dịch" : "Hiện bản dịch";
        $$("[data-translation]", root).forEach((p) => (p.hidden = !visible));
      };
      $("#save-video").onclick = () => save().catch((e) => toast(e.message));
      const answers = () =>
        Object.fromEntries(
          lesson.questions.map((q) => [
            q.id,
            new FormData($("#video-exercises")).get(`q${q.id}`) ?? "",
          ]),
        );
      function feedback(q) {
        const answer = answers()[q.id];
        const correct =
          q.type === "mcq"
            ? Number(answer) === q.answer
            : String(answer).trim().toLowerCase() === q.answer.toLowerCase();
        $(`[data-explain="${q.id}"]`, root).innerHTML =
          `<p class="${correct ? "correct" : "incorrect"}">${correct ? "Đúng" : "Chưa đúng"} · Đáp án: ${esc(q.type === "mcq" ? q.options[q.answer] : q.answer)}<br>${esc(q.explain)}</p>`;
      }
      $("#video-exercises").onchange = (e) => {
        const q = lesson.questions.find((q) => `q${q.id}` === e.target.name);
        if (q && e.target.value.trim()) feedback(q);
      };
      $("#video-exercises").onreset = () => {
        $$("[data-explain]", root).forEach((el) => (el.innerHTML = ""));
        $("#video-score").textContent = "";
        $("#video-exercise-error").textContent = "";
      };
      $("#video-exercises").onsubmit = async (e) => {
        e.preventDefault();
        const button = $("[type=submit]", e.currentTarget);
        button.disabled = true;
        try {
          const all = answers();
          exercise = { ...gradeVideo(lesson, all), answers: all };
          lesson.questions.forEach(feedback);
          dirty = true;
          await save();
          // If another autosave was in flight, flush this new exercise in a second transaction.
          if (dirty) await save();
          $("#video-score").textContent =
            `Đúng ${exercise.correct}/${exercise.total} · Kết quả đã lưu.`;
        } catch (error) {
          $("#video-exercise-error").textContent = error.message;
        } finally {
          button.disabled = false;
        }
      };
      if (exercise?.answers) {
        for (const q of lesson.questions) {
          const val = exercise.answers[q.id];
          const input =
            q.type === "mcq"
              ? $(`[name="q${q.id}"][value="${Number(val)}"]`)
              : $(`[name="q${q.id}"]`);
          if (input) {
            q.type === "mcq" ? (input.checked = true) : (input.value = val);
            feedback(q);
          }
        }
        $("#video-score").textContent =
          `Kết quả đã lưu: ${exercise.correct}/${exercise.total}`;
      }
      savedWords();
      updateMeter();
    } catch (e) {
      toast(e.message);
    } finally {
      opening = 0;
    }
  }
  async function closeStudy() {
    try {
      if (dirty || pending) await save();
    } catch {
      // Lỗi lưu đã hiện ở #video-save-state; vẫn cho quay lại thư viện.
    }
    practice?.dispose();
    wordCard?.dispose();
    player?.dispose();
    practice = wordCard = player = undefined;
    lesson = undefined;
    dirty = false;
    lastTime = null;
    $("#video-study").innerHTML = "";
    $("#video-study").hidden = true;
    $("#video-library-view").hidden = false;
    renderResume();
    list();
    $("#video-search")?.focus();
  }
  function savedWords() {
    const db = api.snapshot(),
      rows = db.personalWords.filter(
        (w) => w.studentId === user.id && w.sourceVideoId === lesson.id,
      );
    $("#video-saved-words").innerHTML = rows.length
      ? rows
          .map(
            (w) => `<p><strong>${esc(w.word)}</strong> · ${esc(w.meaning)}</p>`,
          )
          .join("")
      : '<p class="muted">Chưa có từ. Tra một từ trong transcript để bắt đầu.</p>';
  }
  function lookup(word) {
    try {
      openVideoVocabulary({ word, api, user, lessonId: lesson.id, onSaved: savedWords });
    } catch (error) { toast(error.message); }
  }
  $("#video-search").oninput = list;
  $("#video-level").onchange = list;
  $("#video-topic").onchange = list;
  $("#video-scope").onchange = list;
  $("#video-clear").onclick = () => {
    $("#video-search").value = "";
    $("#video-level").value = "";
    $("#video-topic").value = "";
    $("#video-scope").value = "";
    channel = "";
    renderChannels();
    list();
  };
  const timer = setInterval(() => {
    if (dirty && !pending) save().catch(() => {});
  }, 5000);
  const visibility = () => {
    lastTime = null;
    if (document.hidden) save().catch(() => {});
  };
  document.addEventListener("visibilitychange", visibility);
  cleanup(() => {
    disposed = true;
    clearInterval(timer);
    document.removeEventListener("visibilitychange", visibility);
    save().catch(() => {});
    practice?.dispose();
    wordCard?.dispose();
    player?.dispose();
  });
  renderChannels();
  renderResume();
  list();
  syncVideoBackend(api, user).then(() => {
    if (!disposed) {
      $("#video-storage-status").textContent = "Đã kết nối máy chủ trên máy này; thư viện cá nhân và tiến độ được đồng bộ vào dữ liệu máy chủ.";
      renderResume(); list();
    }
  }).catch(() => {
    // Offline/static hosting keeps using the existing Mock API and LocalStorage.
    if (!disposed) $("#video-storage-status").textContent = "Chưa kết nối máy chủ — vẫn lưu tiến độ trên trình duyệt này.";
  });
  const requested = Number(new URLSearchParams(location.search).get("lesson"));
  if (requested) open(requested);
}
