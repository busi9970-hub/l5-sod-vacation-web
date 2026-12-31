# Web self-check before submission (Section 3.9 / 10.4)

Ticks below describe the current local folder only. Anything depending on your GitHub account, identity or signature is deliberately left unchecked.

## Complete in this folder

- [x] `npm run build` compiles successfully with all ten routes.
- [x] Each required feature is implemented: homepage, navigation bar, login/register with validation, dashboard, subject pages, practice, interactive quiz, automatic marking, progress tracking, search + filter, responsive layout, `loading.js` and `error.js`.
- [x] Four reusable components (`Navbar`, `SubjectCard`, `QuizQuestion`, `ProgressBar`) with props passed from parents.
- [x] Client Components marked `"use client"`; `localStorage` read inside `useEffect`.
- [x] Two subjects with three topics and ten questions each in `data/subjects.js`.
- [x] Twelve real browser screenshots in `screenshots/` covering Section 4.6, including a true 390 px phone-width homepage (`scrollWidth = innerWidth = 390`, no horizontal scroll).
- [x] Real register → login → quiz → submit flow verified; auto-marking tested with empty submission guard, all A = 40%, all correct = 100%, mixed = 30%; results saved to `localStorage` and shown on the dashboard.
- [x] Technical report has the ten sections of Appendix B and captions for the screenshots.
- [x] `.gitignore` excludes `node_modules` and `.next`.

## Still requires you (cannot be done for you)

- [ ] Rewrite every document in your own words so you can explain it without notes (Rule 6).
- [ ] Fill your name, class, index number, GitHub username, repo link and dates.
- [ ] Complete the AI-use log honestly in the report and README.
- [ ] Sign the honesty declaration yourself — an AI cannot sign it for you.
- [ ] Confirm `tedeveloper1` accepted the collaborator invitation on GitHub.
- [ ] Make the six dated pushes with meaningful commit messages and fill the push tables from `git log --oneline`.
- [ ] Re-run the app yourself and demonstrate a small live change (for example adding one question).

**Reference facts to be able to explain:** `useState` holds quiz answers, score and correctCount; `useEffect` loads `results` and `user` from `localStorage`; `score = Math.round(correct / questions.length * 100)`; correct options are distributed across A/B/C; empty submissions are blocked; subject detail route is `/subjects/[id]`; phone viewport 390 px; demo verification quiz scored 30% (all A = 40%, all correct = 100%).
