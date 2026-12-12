# Studee page references supplied by the user

Captured from the 19 images attached in the user request on 04/12/2026. These are internal visual and workflow references for LinguaFlow, not product assets and not evidence that Studee's displayed educational claims/data have been independently verified. Keep LinguaFlow branding and original learning content; do not copy Studee logos, imagery, prose, video, transcripts, or code.

| Image | Page / workflow shown | Suggested LinguaFlow area | Notes |
|---|---|---|---|
| `01-dashboard.png` | Student home/dashboard | `pages/student-dashboard.html` | Dashboard, study path, progress. |
| `02-dashboard-duplicate.png` | Same dashboard as image 01 | same | Exact duplicate of image 01 (SHA-256 verified); retained to preserve the 19 attachment order. |
| `03-courses-empty.png` | Course page, empty state | `pages/student-dashboard.html` / future courses view | Reference empty state only; don't invent courses. |
| `04-talk-library.png` | Speaking scenario library | `pages/student-talk.html`, `js/learning/talk.js` | Scenario selection. |
| `05-talk-session.png` | Speaking session and unavailable connection/beta limit | same | Treat live AI/microphone status as real only if implemented; provide offline/demo and error states. |
| `06-pronunciation-dashboard.png` | Pronunciation groups and progress | `pages/student-pronunciation.html`, `js/learning/pronunciation.js` | IPA groups, progress, weakest sounds. |
| `07-pronunciation-lesson.png` | Pronunciation lesson, model audio and word pairs | same | Reference instructional layout; verify English examples before shipping. |
| `08-pronunciation-practice.png` | Listening discrimination / speaking question | same | Record only supported answers and feedback; do not imply speech scoring unless available. |
| `09-listening-lesson.png` | Listening player and question set | `pages/student-listening.html`, `js/learning/listening.js` | Map to authored listening lessons in db.json; current scripts use Web Speech, not these recordings. |
| `10-reading-lesson.png` | Reading comprehension with quiz | `pages/student-reading.html`, `js/learning/reading.js` | Prefer existing ReadingLibrary; mark generated sample questions as sample. |
| `11-reading-lesson-stitched-view.png` | Long stitched reading page capture | same | Screenshot contains a stitched/overlapping capture; use only visible reading hierarchy, not its apparent page geometry. |
| `12-exam-preparation.png` | Mock exam catalog and skill cards | `pages/student-quiz.html` / future exam view | Existing quizzes are short mock data; do not claim full official Linguaskill/IELTS/TOEIC equivalence. |
| `13-exam-instructions.png` | Timed exam instructions | same | Timer and estimated score must be labeled demo/estimate unless backed by a validated scoring model. |
| `14-video-library.png` | Curated video shelves, continue banner, search/channels | `pages/student-video.html`, `js/learning/video.js` | Existing recommendations JSON is a dated snapshot; only approved lesson URLs should be playable. |
| `15-add-youtube-video-dialog.png` | Add a YouTube video dialog | `pages/teacher-content-build.html`, `js/teaching/video.js` | Teacher flow is the project's existing publish path; don't expose student publishing. |
| `16-video-lesson-subtitles.png` | Video lesson with subtitle transcript | `pages/student-video.html`, `js/learning/video.js` | Existing transcript may be authored and can include Vietnamese translation; verify source and timing. |
| `17-video-lesson-cloze.png` | Video dictation/cloze mode | same | Existing practice state should persist per student/lesson/cue/mode. |
| `18-grammar-library.png` | Grammar topic catalog and progress | `pages/student-grammar.html`, `js/learning/grammar.js` | Use the authored grammar library and quiz questions; distinguish practice progress from mastery. |
| `19-dictionary-entry.png` | Dictionary result with IPA, definitions and synonyms | `pages/student-dictionary.html`, `js/learning/dictionary.js` | Free Dictionary API schema plus local fallback; Vietnamese translations may be incomplete. |

This directory contains copied reference screenshots. Original attachments were not edited. Image 01/02 are byte-identical; all other captures are preserved separately.
