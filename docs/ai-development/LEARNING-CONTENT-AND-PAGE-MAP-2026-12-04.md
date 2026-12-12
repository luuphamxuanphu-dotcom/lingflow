# LinguaFlow learning content, data, and page map for Qoder

Date: 04/12/2026 (Asia/Ho_Chi_Minh). Purpose: give Qoder a single source map for implementing/refining the student-facing interface against existing content and the user's 19 Studee page references.

## Read first

1. `AGENTS.md` — project rules, 10 core data entities, accurate reporting, no unauthorized Git/publish.
2. `docs/design/studee-page-reference-shots/README.md` and the 19 PNGs in that folder — visual/workflow references only.
3. `docs/design/studee-ui-reference-2026-12-04.md` — prior observed UI direction and limitations.
4. `docs/ai-development/UI-HANDOFF-2026-12-04.md` — previous Qoder scope and preserved behavior. Check current working tree before editing; later work may have changed since that handoff.
5. `docs/curriculum-guide.md`, `docs/video-learning.md`, `docs/source-register.md` — learning material origins and limits.

## Existing content and data (repository inspection)

Primary demo/runtime database: `assets/data/db.json`. The file currently contains 6 users, 6 topics, 6 vocabulary sets, 24 flashcards, 4 listening lessons, 4 quizzes, 6 assignments, 6 submissions, 8 quiz results, 14 progress logs, 3 video lessons, and 5 `videoRecommendations` records. Separately, `assets/data/studee-video-recommendations.json` lists 19 channels / 114 third-party video titles. The database also contains `cardReviews`, `reviewPlans`, `personalWords`, `drafts`, `config`, and video progress/catalog fields. `assets/data/localstorage.seed.json` wraps a compatible seed for an empty demo store. Preserve existing student work: API notes say merge newly added learning catalog data only; do not reset LocalStorage or overwrite a non-empty store.

| Learning area | Current source | What exists / boundary |
|---|---|---|
| Student dashboard | `js/learning/dashboard.js`, `js/domain/analytics.js`, `assets/data/db.json` | Real calculations over demo seed and current account progress; seed grades/submissions/progress are marked demo. No backend-authenticated metrics. |
| Courses/topics | `assets/data/db.json` (`topics`, `vocabSets`, `assignments`) and current student modules | Six authored university-English themes from A2–C1. Check existing routes and UX before building a separate catalog; an empty state should reflect actual filtered results. |
| Speaking/Talk | `js/learning/talk.js`, `pages/student-talk.html`, `js/domain/ai-mock.js` | Current capability is mock/demo flow. Do not imply a connected generative AI or speech service unless this checkout actually contains and successfully uses one. Provide unavailable/error and manual fallback states. |
| Pronunciation | `js/learning/pronunciation.js` | Local IPA practice groups and UI. Verify each phonetic example; do not claim automated pronunciation assessment where only playback/self-practice exists. |
| Listening | `assets/data/db.json` `listeningLessons`, `js/learning/listening.js` | Four original scripts: study planning A2; internship interview B1; AI-assisted campus survey B2; evidence-to-claim C1. Eight–ten dialogue segments and 4–5 blanks each. Speech is synthesized with browser Web Speech. Duration/segment timestamps are estimates at 130 wpm, not aligned recorded audio. |
| Reading | `js/domain/reading-library.js`, `js/learning/reading.js` | Use existing authored reading library and item-level explanations. Any newly assembled sample quiz/question must be visibly labeled sample until verified. |
| Mock exams / quizzes | `assets/data/db.json` `quizzes`, `js/domain/assessment.js`, `js/learning/quiz.js` | Four short quizzes for A2/B1/B2. These are demo practice materials, not complete official Linguaskill/IELTS/TOEIC forms or validated score conversions. |
| Video learning | `assets/data/db.json` `videoLessons`; `assets/data/studee-video-recommendations.json`; `js/domain/video-catalog.js`; `js/learning/video.js` and `js/learning/video-practice.js` | Three original A2/B1/B2 lessons with slide videos and system-generated narration. Separately, 19 third-party channels / 114 titles are a dated Studee UI snapshot, not a set of verified playable links: only four recommendation cards have saved records, and only one video URL is explicitly recorded in that JSON. Do not synthesize YouTube IDs, transcripts, translations, or permissions. Keep teacher-added and approved lesson workflow. |
| Grammar | `js/domain/grammar-library.js`, `js/learning/grammar.js` | Existing authored topics, examples and quiz content. Preserve source text and answers; label progress as practice completion, not certified mastery. |
| Dictionary | `js/dictionary-api.js`, `js/learning/dictionary.js`, `docs/dictionary-example.js` | Free Dictionary API is the live lookup source; a local fallback handles unavailable results. API examples are English definitions/IPA, not guaranteed Vietnamese translations. Never fabricate a missing translation. |
| Flashcards / SRS | `assets/data/db.json` (`flashcards`, `cardReviews`, `reviewPlans`), `js/domain/srs.js`, `js/learning/flashcards.js` | 24 authored cards; default SRS values seed new learners. Actual per-user review state belongs to review records. |
| Teacher created content and student submissions | `js/teaching/*`, `js/learning/submission.js`, `assets/data/db.json` | Existing author/publish and submit/grade flows are mock frontend data. Preserve access roles, statuses, drafts and results; do not replace them to match a screenshot. |

## Page references and UI scope

Use the screenshot README as the exact 01–19 index. The screenshots show a mature product; treat them as layout and interaction examples, not as a requirement to copy Studee content/identity. Keep LinguaFlow logo, color tokens, roles, routes, data contracts, keyboard access, responsive shell, and current API. Reuse current 16-page structure where possible. If any requested surface has no corresponding implemented route, report the gap before expanding scope; keep new UI connected to real available data and explicit demo/error states.

High priority interface groups from the references:

1. Shared student shell + dashboard + empty course state (01–03).
2. Talk scenario selection and honest disconnected/beta session states (04–05).
3. Pronunciation catalog, lesson and practice (06–08).
4. Listening player/question flow and reading activity (09–11).
5. Exam catalog and instruction screen with clearly estimated/demo score (12–13).
6. Video browse/add/lesson transcript and cloze modes (14–17); keep student browse separate from teacher publish.
7. Grammar catalog and dictionary result/fallback (18–19).

## Constraints and acceptance for Qoder

- First inspect `git status`, existing pages/modules and current Qoder changes; do not overwrite team edits or recreate existing work.
- Prefer small, connected UI changes over placeholder routes. Use existing data through the current API/domain modules; no shadow/duplicate seed schema.
- Preserve progress and drafts, role guards, published/draft states, and all working quiz/video flows. Do not reset or bulk rewrite LocalStorage.
- Clearly badge demo data, estimated duration/scores, mock Talk/AI, synthesized audio and third-party video recommendations. Loading/empty/error/unavailable/disabled/completed states should reflect the real operation.
- Use semantic HTML and ES6 patterns already in the project; make responsive and keyboard accessible; honor reduced-motion settings.
- Do not copy Studee logo, branded images, video thumbnails, text, subtitles or source. The screenshot directory is internal reference material; do not add its images to product UI/build output.
- Run only checks relevant to files actually changed; record the real commands/results and limits. No browser/Cốc Cốc, microphone, remote API, publish, commit, or PR claims without performing each action. No commit/push/publish unless separately assigned.

## Source files to inspect before implementation

`pages/student-dashboard.html`, `pages/student-talk.html`, `pages/student-pronunciation.html`, `pages/student-listening.html`, `pages/student-reading.html`, `pages/student-quiz.html`, `pages/student-video.html`, `pages/student-grammar.html`, `pages/student-dictionary.html`; `js/main.js`, `js/api.js`, `js/domain/`, `js/learning/`; `css/style.css`, `css/video.css`; `assets/data/db.json`, `assets/data/localstorage.seed.json`, `assets/data/studee-video-recommendations.json`.

Deliver back: a concise page-to-source implementation plan first; then implement only where current code actually has a gap. Summarize modified files, real check results, unresolved content validation, and any student/team edits still required.
