import {
  $,
  $$,
  esc,
  heading,
  toast,
  empty,
  icon,
  speak,
  celebrate,
  nudge,
} from "../ui.js";
import { lookupDictionary } from "../dictionary-api.js";

const normalize = (value) =>
  String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, " ");

export function dictionary({ api, user, cleanup }) {
  const root = $("#content");
  const db = api.snapshot();
  const cards = (db.flashcards || [])
    .filter((card) => (card.publicationStatus || "active") === "active")
    .sort((a, b) => a.word.localeCompare(b.word));
  const wordOfDay =
    cards.length > 0
      ? cards[
          Math.floor(
            new Date(new Date().toLocaleDateString("en-CA")).getTime() /
              86400000,
          ) % cards.length
        ]
      : null;
  let current = null;
  let requestToken = 0;

  root.innerHTML =
    heading(
      "Từ điển LinguaFlow",
      "Tra nghĩa tiếng Anh, nghe phát âm và lưu từ vào Cần ôn với nghĩa tiếng Việt của bạn.",
      `<span class="badge gray">${cards.length} từ trong lộ trình</span>`,
      "Tra cứu",
    ) +
    `<section class="dict-hero card">
      <p class="eyebrow">Từ điển</p>
      <h2>Một từ, nhiều ngữ cảnh</h2>
      <p>Định nghĩa tiếng Anh lấy từ Free Dictionary API. Nghĩa tiếng Việt do bạn nhập khi lưu để ôn tập.</p>
      <form id="dict-form" class="dict-search" role="search">
        <label class="sr-only" for="dict-input">Nhập một từ tiếng Anh</label>
        <input id="dict-input" type="search" maxlength="60" autocomplete="off" spellcheck="false" placeholder="Nhập một từ tiếng Anh, ví dụ: evidence">
        <button class="btn primary" type="submit">${icon("search")} Tra từ</button>
      </form>
      <div id="dict-suggestions" class="dict-suggestions" aria-live="polite"></div>
      <div class="dict-quick">${wordOfDay ? `<button type="button" class="word-chip" data-word-of-day><span>Từ hôm nay</span><strong>${esc(wordOfDay.word)}</strong><small>${esc(wordOfDay.phonetic)}</small></button>` : ""}<span class="small muted">Không gửi dữ liệu học tập lên máy chủ; chỉ gửi từ cần tra.</span></div>
    </section>
    <div class="dict-layout">
      <section class="card dict-result" id="dict-result" aria-live="polite"></section>
      <aside class="stack">
        <section class="card">
          <div class="card-head"><h2>Đã lưu Cần ôn</h2><span class="badge gray" id="saved-count"></span></div>
          <div id="saved-words" class="saved-words"></div>
        </section>
        <section class="card">
          <h2>Từ trong lộ trình</h2>
          <p class="small muted">Bấm để xem nhanh nghĩa, IPA và ví dụ.</p>
          <div class="dict-mini-list">${cards
            .slice(0, 8)
            .map(
              (card) => `<button type="button" class="dict-mini" data-local="${card.id}"><span><strong>${esc(card.word)}</strong><small>${esc(card.phonetic)}</small></span><span class="badge gray">${esc(card.level)}</span></button>`,
            )
            .join("")}</div>
        </section>
      </aside>
    </div>`;

  const searchInput = $("#dict-input");
  const suggestions = $("#dict-suggestions");
  searchInput.addEventListener("input", () => {
    const value = normalize(searchInput.value);
    const hits = value ? cards.filter((card) => normalize(card.word).startsWith(value)).slice(0, 5) : [];
    suggestions.innerHTML = hits.map((card) =>
      `<button type="button" class="word-chip" data-suggest="${card.id}"><strong>${esc(card.word)}</strong><small>${esc(card.phonetic || "")}</small></button>`
    ).join("");
  });
  suggestions.addEventListener("click", (event) => {
    const button = event.target.closest("[data-suggest]");
    const card = button && cards.find((item) => item.id === Number(button.dataset.suggest));
    if (!card) return;
    searchInput.value = card.word;
    suggestions.replaceChildren();
    showLocal(card);
  });

  function savedWords() {
    return (api.snapshot().personalWords || []).filter(
      (word) => word.studentId === user.id,
    );
  }

  function renderSaved() {
    const rows = savedWords();
    $("#saved-count").textContent = `${rows.length} từ`;
    $("#saved-words").innerHTML = rows.length
      ? rows
          .slice()
          .reverse()
          .slice(0, 6)
          .map(
            (word) => `<button type="button" class="saved-word" data-saved="${esc(word.word)}"><span><strong>${esc(word.word)}</strong><small>${esc(word.meaning)}</small></span>${icon("arrow-right")}</button>`,
          )
          .join("")
      : empty("Chưa lưu từ nào", "Tra một từ rồi thêm nghĩa tiếng Việt để lưu vào Cần ôn.");
    $$("[data-saved]", $("#saved-words")).forEach((button) => {
      button.onclick = () => {
        const word = savedWords().find(
          (item) => normalize(item.word) === normalize(button.dataset.saved),
        );
        if (word) showSaved(word);
      };
    });
  }

  function showLocal(card) {
    requestToken++;
    current = {
      kind: "local",
      word: card.word,
      phonetic: card.phonetic,
      meaning: card.meaning_vi,
      example: card.example_en,
      exampleVi: card.example_vi,
      level: card.level,
      source: "LinguaFlow · thẻ từ vựng",
      sourceUrls: [],
      local: card,
    };
    renderResult();
    scrollResult();
  }

  function showSaved(word) {
    current = {
      kind: "saved",
      word: word.word,
      phonetic: word.phonetic || "",
      meaning: word.meaning,
      example: word.example || "",
      source: word.source || "LinguaFlow · Cần ôn",
      sourceUrls: word.sourceUrls || [],
      local: cards.find((card) => normalize(card.word) === normalize(word.word)),
    };
    renderResult();
    scrollResult();
  }

  function scrollResult() {
    $("#dict-result").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function loadingState(word) {
    $("#dict-result").innerHTML = `<div class="loading" aria-busy="true">Đang tra “${esc(word)}”…</div>`;
  }

  function errorState(error, word) {
    const matches = cards.filter((card) =>
      card.word.toLowerCase().includes(normalize(word).split(" ")[0]),
    );
    $("#dict-result").innerHTML = `<div class="dict-error">
      <div class="empty-symbol">${icon("search")}</div>
      <h2>Chưa tra được “${esc(word)}”</h2>
      <p>${esc(error.message)}</p>
      <p class="small muted">Bạn vẫn có thể dùng các từ có sẵn trong lộ trình hoặc thử lại khi có mạng.</p>
      ${
        matches.length
          ? `<div class="word-chips">${matches
              .slice(0, 6)
              .map(
                (card) => `<button type="button" class="word-chip" data-local="${card.id}"><strong>${esc(card.word)}</strong><span>${esc(card.meaning_vi)}</span></button>`,
              )
              .join("")}</div>`
          : ""
      }
    </div>`;
    $$("[data-local]", $("#dict-result")).forEach((button) => {
      button.onclick = () =>
        showLocal(cards.find((card) => card.id === Number(button.dataset.local)));
    });
  }

  async function search(raw) {
    const word = normalize(raw);
    if (!word) return;
    suggestions.replaceChildren();
    const token = ++requestToken;
    $("#dict-input").value = word;
    const url = new URL(location.href);
    url.searchParams.set("word", word);
    history.replaceState(null, "", url);
    loadingState(word);
    try {
      const entry = await lookupDictionary(word);
      if (token !== requestToken) return;
      const local = cards.find((card) => normalize(card.word) === word);
      current = {
        kind: "online",
        word: entry.word,
        phonetic: entry.phonetic,
        meanings: entry.meanings,
        source: entry.source,
        sourceUrls: entry.sourceUrls,
        license: entry.license,
        local,
      };
      renderResult();
    } catch (error) {
      if (token !== requestToken) return;
      const local = cards.find((card) => normalize(card.word) === word);
      if (local) {
        current = {
          kind: "local",
          word: local.word,
          phonetic: local.phonetic,
          meaning: local.meaning_vi,
          example: local.example_en,
          exampleVi: local.example_vi,
          level: local.level,
          source: "LinguaFlow · thẻ từ vựng",
          sourceUrls: [],
          local,
          offline: error.message,
        };
        renderResult();
      } else {
        errorState(error, word);
      }
    }
  }

  function definitionList(meanings) {
    return meanings
      .map(
        (meaning) => `<div class="dict-meaning"><h3>${esc(meaning.type || "meaning")}</h3><ol>${meaning.definitions
          .slice(0, 5)
          .map(
            (definition) => `<li><p>${esc(definition.definition_en)}</p>${definition.example_en ? `<p class="dict-example">“${esc(definition.example_en)}”</p>` : ""}${definition.synonyms?.length ? `<p class="small muted">Từ gần nghĩa: ${definition.synonyms.slice(0, 5).map(esc).join(", ")}</p>` : ""}</li>`,
          )
          .join("")}</ol></div>`,
      )
      .join("");
  }

  function saveForm(prefill, note) {
    return `<div class="dict-save">
      <div><h3>Lưu vào Cần ôn</h3><p class="small muted">${esc(note)}</p></div>
      <label for="dict-meaning">Nghĩa tiếng Việt của bạn</label>
      <div class="dict-save-row"><input id="dict-meaning" maxlength="240" value="${esc(prefill)}" placeholder="Ví dụ: bằng chứng hỗ trợ một nhận định"><button type="button" class="btn primary" data-save>${icon("book")} Lưu từ</button></div>
      <p class="small muted">Từ sẽ xuất hiện trong trang Luyện từ vựng để bạn ôn tiếp.</p>
    </div>`;
  }

  function renderResult() {
    const host = $("#dict-result");
    if (!current) {
      host.innerHTML = `<div class="dict-welcome">${wordOfDay ? `<div class="dict-wod"><span class="badge">Từ hôm nay · ${esc(wordOfDay.level)}</span><h2 lang="en">${esc(wordOfDay.word)}</h2><p class="studio-ipa">${esc(wordOfDay.phonetic)}</p><p>${esc(wordOfDay.meaning_vi)}</p><p class="small muted" lang="en">${esc(wordOfDay.example_en)}</p><div class="row"><button type="button" class="btn primary" data-start-word>Xem từ này</button><button type="button" class="btn" data-say-word>${icon("volume")} Nghe</button></div></div>` : empty("Chưa có từ mẫu", "Hãy tra một từ tiếng Anh ở ô phía trên.")}</div>`;
      bindWelcome();
      return;
    }
    if (current.kind === "online") {
      const sourceUrl = (current.sourceUrls || []).find((url) =>
        /^https?:\/\//i.test(url),
      );
      host.innerHTML = `<div class="dict-head">
          <div><span class="badge">Online · Free Dictionary</span><h2 lang="en">${esc(current.word)}</h2><p class="studio-ipa">${esc(current.phonetic || "Chưa có IPA")}</p></div>
          <div class="row"><button type="button" class="btn" data-say-word>${icon("volume")} Nghe</button></div>
        </div>
        ${definitionList(current.meanings)}
        ${saveForm(current.local?.meaning_vi || "", "Định nghĩa tiếng Anh ở trên; nhập nghĩa tiếng Việt bạn muốn ôn.")}
        <p class="dict-source">Nguồn: <a href="${esc(current.source)}" target="_blank" rel="noopener">${esc(current.source)}</a>${current.license ? ` · Giấy phép ${esc(current.license.name || current.license)}` : ""}${sourceUrl ? ` · <a href="${esc(sourceUrl)}" target="_blank" rel="noopener">Trang nguồn</a>` : ""}</p>`;
    } else {
      host.innerHTML = `<div class="dict-head">
          <div><span class="badge ${current.kind === "saved" ? "green" : "gray"}">${current.kind === "saved" ? "Đã lưu trong Cần ôn" : `LinguaFlow · ${esc(current.level || "Từ vựng")}`}</span><h2 lang="en">${esc(current.word)}</h2><p class="studio-ipa">${esc(current.phonetic || "Chưa có IPA")}</p></div>
          <button type="button" class="btn" data-say-word>${icon("volume")} Nghe</button>
        </div>
        ${current.offline ? `<p class="note">Định nghĩa trực tuyến chưa tải được: ${esc(current.offline)}. Đang hiển thị mục từ cục bộ.</p>` : ""}
        <div class="dict-meaning"><h3>Nghĩa tiếng Việt</h3><p>${esc(current.meaning)}</p>${current.example ? `<p class="dict-example" lang="en">“${esc(current.example)}”</p>` : ""}${current.exampleVi ? `<p class="small muted">${esc(current.exampleVi)}</p>` : ""}</div>
        ${saveForm(current.meaning, "Bạn có thể sửa nghĩa tiếng Việt trước khi lưu lại.")}
        <p class="dict-source">Nguồn: ${esc(current.source)}</p>`;
    }
    $("[data-say-word]", host).onclick = () => speak(current.word);
    $("[data-save]", host).onclick = (event) =>
      saveWord(event.currentTarget);
  }

  async function saveWord(button) {
    const meaning = $("#dict-meaning").value.trim();
    if (!meaning) {
      toast("Nhập nghĩa tiếng Việt trước khi lưu.", "error");
      nudge($("#dict-meaning"));
      $("#dict-meaning").focus();
      return;
    }
    button.disabled = true;
    try {
      await api.save("personalWords", {
        studentId: user.id,
        word: normalize(current.word),
        meaning,
        phonetic: current.phonetic || "",
        example:
          current.example ||
          current.meanings?.[0]?.definitions?.[0]?.example_en ||
          "",
        source: current.source,
        sourceUrls: current.sourceUrls || [],
        license: current.license || null,
        status: "review",
        nextReviewAt: new Date().toISOString(),
      });
      toast(`Đã lưu “${current.word}” vào Cần ôn.`, "success");
      celebrate(6);
      button.textContent = "Đã lưu";
      renderSaved();
    } catch (error) {
      toast(error.message);
      button.disabled = false;
    }
  }

  function bindWelcome() {
    const start = $("[data-start-word]");
    if (start)
      start.onclick = () => {
        showLocal(wordOfDay);
        $("#dict-input").value = wordOfDay.word;
        history.replaceState(null, "", `?word=${encodeURIComponent(wordOfDay.word)}`);
      };
    const say = $("[data-say-word]");
    if (say) say.onclick = () => speak(wordOfDay.word);
  }

  $("#dict-form").onsubmit = (event) => {
    event.preventDefault();
    void search($("#dict-input").value);
  };
  $$("[data-local]").forEach((button) => {
    button.onclick = () =>
      showLocal(cards.find((card) => card.id === Number(button.dataset.local)));
  });
  cleanup(() => {
    requestToken++;
    speechSynthesis.cancel();
  });
  renderSaved();
  renderResult();
  const initial = new URLSearchParams(location.search).get("word");
  if (initial) void search(initial);
}
