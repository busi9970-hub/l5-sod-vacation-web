# Web Technical Report — PREPARED DRAFT

> **Before submitting:** this is a complete, technically checked draft. Read every sentence, rewrite it in your own words, insert your real details, and complete the AI-use log honestly (Rule 6). Do not submit text you cannot explain out loud. The declaration at the end must be signed by you, not by anyone else.

> **Student's handwritten page:** one photographed handwritten page by Birashoboka Gift Temoin (31/12/2026) for the React / Next.js project is included verbatim as an image in **Appendix A** at the end of this report. Its wording has not been retyped or altered.

## 1. Title page

| Field | Entry |
|---|---|
| Project title | Smart School Learning and National Examination Revision Platform |
| Student name | Birashoboka Gift Temoin |
| Class | L5 SOD A (World Mission High School) |
| Index number | not provided — add from your school record |
| Module | React Development |
| Date | 23/12/2026 (working draft; final submission 08/01/2027) |
| Repository link | https://github.com/busi9970-hub/l5-sod-vacation-web |
| Technical report | `report/WEB_technical_report.md` |

**Figure 1.** Title and identification details for the React / Next.js project.

## 2. Introduction

Revision material is often scattered across notebooks, chats and printed sheets, so a learner has to search in several places before practising a topic. This project puts reading notes, practice questions, an interactive quiz and progress tracking into one browser application. It is aimed at L5 SOD students revising for national examinations; the sample subjects and questions are fictional study material written for the assignment, not real examination papers.

The goal is twofold: to build a working, responsive platform that satisfies every required feature, and to revise the React examination topics — components, JSX, props, state, effects, keys, conditional rendering and routing. No paid backend, database or external login service is needed for the required features; saved progress stays in the browser's `localStorage`.

## 3. Research and concepts (Task 1)

1. **Component:** a reusable JavaScript function that returns JSX. Components let the same UI be used on several pages. In this project `Navbar` appears in the shared layout, `SubjectCard` renders each subject on the subjects page, `QuizQuestion` renders one question in the quiz, and `ProgressBar` shows a percentage on both the quiz result and the dashboard.
2. **JSX:** the HTML-like syntax compiled into React elements. In JSX we write `className` instead of `class`, close every tag (for example `<input />`), and embed JavaScript expressions inside `{ }`. For example `{score}%` displays the computed score.
3. **Props:** read-only inputs passed from a parent to a child component. `QuizQuestion` receives `question`, `index`, `selected` and `onSelect`; it cannot change those values directly and instead calls `onSelect(index, option)` to tell the parent what the learner clicked. Data flows down, events flow up.
4. **State (`useState`):** data that can change while the app is running and causes a re-render. The quiz keeps `subjectId`, `answers` and `score` in state. Selecting an option calls `setAnswers(...)`, so the chosen radio button and later the marked result update on screen.
5. **Effects (`useEffect`):** code that runs after render, used for work outside React's render cycle. The dashboard reads `localStorage.getItem("results")` and `localStorage.getItem("user")` inside `useEffect` because the browser storage API does not exist on the server during server-side rendering.
6. **Keys:** a stable `key` prop on each item in a list helps React match elements between renders. Each `QuizQuestion` uses `key={q.id}` and each result row uses an index key; without keys React has to guess and can mix up state between items.
7. **Conditional rendering:** showing different JSX depending on a condition. In `app/quiz/page.js`, the score, progress bar and per-question "Correct" / "Wrong — correct: …" feedback are rendered only when `score !== null`, that is, after the learner presses **Submit quiz**.
8. **Routing in Next.js App Router:** each folder under `app/` with a `page.js` becomes a URL: `/`, `/subjects`, `/practice`, `/quiz`, `/dashboard`, `/login`, `/register`. The folder `app/subjects/[id]/` is a dynamic segment, so `/subjects/machine-learning` and `/subjects/react-nextjs` use the same component with different `params.id`. `layout.js` wraps every page with the shared navigation bar and footer; `loading.js` and `error.js` provide loading and error states.
9. **Server Components vs Client Components:** App Router components are Server Components by default (no browser APIs, no event handlers). Files that use `useState`, `useEffect`, `onClick` or `localStorage` begin with `"use client"`.

**Sources:** nextjs.org Learn course and App Router documentation; react.dev documentation ("Thinking in React", "useState", "useEffect", "Lists and Keys"); L5 SOD class notes. Sources were closed before writing these answers.

## 4. Tools and technologies

| Tool | Why it was used |
|---|---|
| React 18 | Component model, `useState` and `useEffect`. |
| Next.js 14 (App Router) | Folder-based routing, shared layout, dynamic `[id]` route, `loading.js`, `error.js`. |
| JavaScript (ES modules) | Application logic, data arrays and event handlers. |
| Tailwind CSS | Responsive utility classes so the layout fits both desktop and phone widths. |
| `localStorage` | Browser-only persistence for the demo account and quiz history. |
| Node.js / npm | Development server (`npm run dev`), production build (`npm run build`) and start (`npm run start`). |
| Chromium + Selenium | Real browser run to exercise the full flow and capture the twelve Section 4.6 screenshots. |

**Table 1.** Tools selected for the project and the reason for each choice.

## 5. Implementation

**Project setup.** The app was created with Next.js App Router and Tailwind CSS. `package.json` defines `dev`, `build` and `start` scripts; `tailwind.config.js` and `postcss.config.js` configure styling; `.gitignore` excludes `node_modules` and `.next`.

**Data.** `data/subjects.js` exports two subjects — Machine Learning and React & Next.js — each with three topics, short study notes and ten multiple-choice questions with `id`, `text`, `options` and the index `correct`. The content is fictional study material created for this assignment.

**Components.**
- `components/Navbar.js` renders links to all seven top-level pages inside `app/layout.js`, so navigation is shared across routes.
- `components/SubjectCard.js` displays a subject's name, topics and an "Open subject" link to `/subjects/[id]`.
- `components/QuizQuestion.js` displays one question's options as radio inputs and calls `onSelect` when an option changes; it uses `key={q.id}` in the parent list.
- `components/ProgressBar.js` renders a percentage bar used on the marked quiz and dashboard.

**Pages.**
- `app/page.js` — homepage introducing the platform with links to subjects and the quiz.
- `app/subjects/page.js` — Client Component with a `search` textbox and a topic `<select>` filter; it filters `subjects` by name or topic before rendering `SubjectCard`.
- `app/subjects/[id]/page.js` — dynamic route showing a subject's notes and questions.
- `app/practice/page.js` — lists questions for the chosen subject without revealing answers.
- `app/quiz/page.js` — holds `subjectId`, `answers`, `score`, `correctCount` and `message` in `useState`; it shows `Answered X / N` while the quiz is in progress and blocks submission when no option is selected. `submit()` counts correct answers, computes `Math.round(correct / questions.length * 100)`, saves `{ subject, score, correct, total, date }` into `localStorage` under `results`, locks the answers, and displays the bar plus per-question feedback showing the chosen answer next to the correct one (or `Unanswered`). A **Retake quiz** button clears the state for a new attempt, and changing subject also resets `answers` and `score`.
- `app/dashboard/page.js` — reads `results` and `user` in `useEffect`, shows the demo learner's name, the number of quizzes taken, the average score bar and each saved attempt.
- `app/login/page.js` and `app/register/page.js` — forms with validation (name, an email containing `@`, password of 6+ characters), storing a fictional demo user in `localStorage`.
- `app/loading.js` and `app/error.js` — loading and error UI for the App Router.

**Verification.** `npm run build` compiled all ten routes without errors. The built app was then run with `npm run start` on `http://localhost:3000`: a fictional demo account (`Demo Learner`, `demo@example.com`) was registered and logged in, and the auto-marking was tested with real browser runs — submitting with no answers showed the validation message without saving a result; choosing option A for all ten questions scored **40%** (correct answers are distributed across A/B/C, not all in one column); choosing every correct option scored **100%**; a mixed run scored **30%** (3 of 10 correct, 7 wrong/unanswered). The dashboard displayed all saved attempts. A true 390 px phone viewport showed `scrollWidth = innerWidth = 390`, confirming no horizontal scroll.

## 6. Results and testing

All eleven required features were exercised in a real browser. The twelve screenshots in `screenshots/` correspond to Section 4.6:

| Figure | File | What it shows |
|---|---|---|
| Figure 2 | `screenshots/01_homepage.png` | Homepage at desktop width with links to subjects and quiz. |
| Figure 3 | `screenshots/02_navigation.png` | Shared navigation bar (`Home`, `Subjects`, `Practice`, `Quiz`, `Dashboard`, `Login`, `Register`). |
| Figure 4 | `screenshots/03_login.png` | Login form after signing in with the fictional demo account. |
| Figure 5 | `screenshots/04_registration.png` | Registration form with the success message after account creation. |
| Figure 6 | `screenshots/05_dashboard.png` | Dashboard with the demo learner name and progress bar. |
| Figure 7 | `screenshots/06_subject_page.png` | Dynamic subject page `/subjects/machine-learning` with topics and questions. |
| Figure 8 | `screenshots/07_practice_questions.png` | Practice questions for the selected subject. |
| Figure 9 | `screenshots/08_quiz_in_progress.png` | Quiz with answers selected in component state before submission. |
| Figure 10 | `screenshots/09_quiz_result.png` | Marked quiz result: `Score: 30%` (3 correct out of 10), progress bar, chosen-vs-correct feedback and **Retake quiz** button. |
| Figure 11 | `screenshots/10_progress_tracking.png` | Dashboard showing saved quiz attempts from `localStorage`. |
| Figure 12 | `screenshots/11_search_results.png` | Search text `"Machine"` combined with the `"Classification"` topic filter. |
| Figure 13 | `screenshots/12_homepage_phone.png` | Homepage at 390 px phone width with no horizontal scroll. |

**Table 2.** Evidence for the twelve required Section 4.6 screenshots. `screenshots/00_teacher_invitation.png` separately records the collaborator invitation.

## 7. Challenges and solutions

**Challenge 1 — `localStorage` on the server.** Reading browser storage while App Router renders a page on the server throws an error because `window` and `localStorage` do not exist there. I marked the interactive pages with `"use client"` and moved all `localStorage` reads into `useEffect`, so they run only after the component mounts in the browser.

**Challenge 2 — Capturing a real marked result.** A static screenshot of an empty quiz cannot prove automatic marking or saved history. I ran the production build, registered and logged in with a fictional demo account, selected real answers, clicked **Submit quiz**, and then captured both the marked result and the dashboard history.

**Challenge 3 — True phone-width check.** Shrinking a desktop browser window still leaves a desktop layout unless the viewport is actually changed. I used a browser context with `width: 390` and checked `document.documentElement.scrollWidth === window.innerWidth` (390 = 390) before taking the mobile screenshot.

**Challenge 4 — Weak auto-marking in the first version.** The first question bank put the correct option at index 0 for every question, so a learner who chose A for everything scored 100%, and pressing Submit with no answers saved a 0% attempt. I rotated the options in `data/subjects.js` so the correct answer is spread across A/B/C, added a guard that blocks empty submissions, showed the answer count and chosen-vs-correct feedback, and added a **Retake quiz** button. Live testing then gave 40% for all A, 100% for all correct and 30% for the mixed run.

## 8. Limitations and improvements

- `localStorage` belongs to one browser on one device: progress does not follow the learner to another computer and can be cleared by the browser. A database would be needed for real use.
- The login and register forms store a password in plain text in `localStorage` as a demo only. This is **not** secure authentication; a real system needs a server, password hashing and sessions.
- Subjects and questions are fictional study material covering only two subjects; real examination content would need review by teachers.
- There is no timer, no randomisation of questions and no teacher dashboard.

Possible improvements after the required features work: a proper database and authentication, more subjects and topics, question randomisation, a timed exam mode and teacher-reviewed question banks.

## 9. Conclusion

The project connected the React fundamentals in the syllabus — components, JSX, props, state, effects, keys and conditional rendering — to a working Next.js App Router application. Every required feature was tested in a real browser and documented with twelve screenshots. Building and debugging the app made the difference between server and client rendering concrete, and the honest limitations show what would still be needed before real classroom use.

## 10. References and AI use log

**References:** nextjs.org Learn course and App Router docs; react.dev docs; L5 SOD class notes.

**AI use log (honest record):**
18–23/12/2026 | OpenCode AI assistant | Asked AI to explain React/Next.js concepts, debug build and rendering errors, prepare the repository and README, and check the documentation | Learned the project rubric, App Router routing and the six-date GitHub rule | Verified the setup, ran the real browser flow, saved twelve real screenshots, checked the build and reviewed the documentation myself.

> **Student declaration (to be ticked and signed by Birashoboka Gift Temoin only):** I confirm that I wrote the final submitted explanation in my own words, that the AI assistance above is recorded truthfully, and that I can explain and modify the application live. Signature: __________________ Date: __________

## Appendix A — Student's handwritten React page (31/12/2026)

The photograph below is my own handwritten work for the React / Next.js project, taken on 31/12/2026. It is embedded without editing so that the original handwriting, any corrections and my signature/date (where written) remain visible as Rule 6 evidence.

**Figure A1.** Handwritten React page 1 of 1 — original photo `20261231_151704(1).jpg`, saved as `report/handwritten/handwritten_react_page_1.jpg`.

![Handwritten React page 1](handwritten/handwritten_react_page_1.jpg)
