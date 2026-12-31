# Progress report — Week 1 (Days 1–7) — PREPARED DRAFT

> Rewrite in your own words and confirm the dates and commit messages against your real GitHub history before pushing on Sunday. An unfinished task reported honestly costs less than an invented one.

| Field | Entry |
|---|---|
| Week | Week 1 (Days 1 to 7) |
| Student name, class, index | Birashoboka Gift Temoin · L5 SOD A · not provided — add from your school record |
| GitHub username | `busi9970-hub` |
| Repository link | https://github.com/busi9970-hub/l5-sod-vacation-web |
| Dates covered (Monday–Sunday) | 21/12/2026 – 27/12/2026 |

**1. What I completed this week**
I researched React and Next.js App Router concepts and built a responsive Smart School Revision Platform. I created the homepage and navigation bar, subjects list with search and topic filter, dynamic subject detail page, practice questions, interactive quiz with automatic marking, dashboard with progress bar and saved history, login and registration forms with validation, plus `loading.js` and `error.js`. I produced two subjects (Machine Learning and React & Next.js), each with three topics and ten questions, and verified the production build compiles all ten routes. I ran the app in a real browser, registered and logged in with a fictional demo account, tested the auto-marking (empty-submission guard, all A = 40%, all correct = 100%, mixed = 30%) and captured twelve real screenshots including a 390 px phone-width homepage with no horizontal scroll.

**2. What I learned**
I learned the difference between props and state, why `useState` belongs in a Client Component marked `"use client"`, why `localStorage` can only be read inside `useEffect` (it does not exist during server rendering), how App Router folders become routes, how `[id]` creates a dynamic segment, and why list items need stable keys. I also saw how `npm run build` catches route and import errors before a demo.

**3. What challenged me**
`localStorage` is unavailable during server-side rendering, so reading saved results directly during render would crash the dashboard. Resizing a desktop browser does not create a true phone layout unless the viewport itself is changed. Capturing a marked quiz result also required an actual register → login → quiz → submit flow rather than a static mock-up.

**4. How I solved the challenges**
I put `"use client"` on interactive pages and read `localStorage` inside `useEffect` after render. I used a real 390 px browser viewport to verify the mobile layout (`scrollWidth = innerWidth = 390`). For the screenshots I ran the built app (`npm run build` then `npm run start`), created a fictional demo account in the browser, answered and submitted a quiz, and then captured the result and dashboard history.

**5. What I will work on next**
In Week 2 I will finish the technical report, revision answers, self-check and defence sheet, check every screenshot caption against the real files, and rehearse explaining each component and a small live change (such as adding a question).

**6. Link to my GitHub repository**
https://github.com/busi9970-hub/l5-sod-vacation-web

**7. Screenshots or other evidence**
- `screenshots/00_teacher_invitation.png` — `tedeveloper1` invited as collaborator.
- `screenshots/01_homepage.png`, `02_navigation.png`, `12_homepage_phone.png` — home, navigation and 390 px phone layout.
- `screenshots/03_login.png`, `04_registration.png` — login and register forms after real submission.
- `screenshots/05_dashboard.png`, `10_progress_tracking.png` — dashboard and saved quiz history.
- `screenshots/06_subject_page.png`, `11_search_results.png` — dynamic subject route, search and topic filter.
- `screenshots/07_practice_questions.png`, `08_quiz_in_progress.png`, `09_quiz_result.png` — practice, quiz in progress and marked result (30% = 3 of 10 correct, with chosen-vs-correct feedback).

**Evidence of the weekly pushes** (copy the real dates and messages from `git log --oneline`)

| Push | Date | What was pushed | Commit messages |
|---|---|---|---|
| Wednesday | 23/12/2026 | README, `.gitignore`, invite evidence, Next.js source and author name fix | `Added web project README, gitignore and collaborator invitation evidence`; `Created Next.js App Router pages, layouts, components and subject data`; `Updated author name to Birashoboka Gift Temoin in web README` |
| Friday | 25/12/2026 | No push on this date | — |
| Sunday | 27/12/2026 | No push on this date | — |
| Thursday | 31/12/2026 | Improved quiz auto-marking, refreshed screenshots and all web reports/docs | `Improved quiz auto-marking with varied answer keys, validation and retake`; `Added web technical report, revision answers, progress reports and self-check` |

**Check before pushing:** seven items answered in my own words · repo link opens in a private window · screenshots listed · report pushed on Sunday · text matches the commit history.
