# Web / React — revision answers — PREPARED DRAFT

**Study material.** Answer each question first without looking, compare with these model answers, then mark yourself green (confident), yellow (partly sure) or red (need to revise). Rewrite any answer you cannot explain in your own words before submitting.

**Student's handwritten work (31/12/2026):** the photographed handwritten React page is included verbatim in `report/WEB_technical_report.md` → Appendix A (`report/handwritten/handwritten_react_page_1.jpg`).

## Theoretical questions

**R1. What is a React component? [Basic]**
A component is a reusable JavaScript function that returns JSX describing part of the user interface. Components can be reused on several pages and can accept inputs (props). In this project `Navbar`, `SubjectCard`, `QuizQuestion` and `ProgressBar` are components.

**R2. What is JSX, and how is it different from HTML? [Basic]**
JSX is a syntax extension that lets us write HTML-like markup inside JavaScript; it compiles into React element objects. Differences include `className` instead of `class`, self-closing tags such as `<input />`, and JavaScript expressions inside `{ }` such as `{score}%`.

**R3. What are props? Are they mutable? [Basic]**
Props are inputs passed from a parent component to a child, for example `<QuizQuestion question={q} index={i} selected={answers[i]} onSelect={select} />`. Props are read-only inside the child; to change data, the child calls a callback prop such as `onSelect` and the parent updates its state.

**R4. What is state and which hook manages it? [Basic]**
State is data that can change while the app is running and triggers a re-render. It is managed with `useState(initialValue)`, which returns the current value and a setter function. In `app/quiz/page.js`, `answers`, `subjectId` and `score` are state.

**R5. What is `useEffect` used for? Why is it needed for `localStorage`? [Intermediate]**
`useEffect` runs code after a component renders, for subscriptions, timers or reading browser APIs. `localStorage` exists only in the browser, not on the server during Next.js server rendering. Reading it inside `useEffect` in a Client Component avoids a server-side error.

**R6. Why do lists in React need a `key`? [Basic]**
Keys give React a stable identity for each item so it can match elements between renders and preserve the right state when items change or reorder. In the quiz, each question uses `key={q.id}`. Using array indices is acceptable only for static lists that never reorder.

**R7. What is conditional rendering? Give an example from this project. [Basic]**
Conditional rendering shows different JSX depending on a condition, using `&&`, a ternary `? :`, or an early `return`. In the quiz, the score, progress bar and correct/wrong feedback appear only when `score !== null` (after submission).

**R8. Server Components vs Client Components in App Router. [Intermediate]**
Server Components render on the server by default, can fetch data directly and cannot use browser APIs or event handlers. A file needs `"use client"` at the top when it uses `useState`, `useEffect`, `onClick` or `localStorage`. In this project the subjects page, practice, quiz, dashboard, login and register are Client Components.

**R9. How does App Router map folders to URLs? What is `[id]`? [Intermediate]**
Each folder under `app/` containing `page.js` defines a route. `app/subjects/page.js` maps to `/subjects`, and `app/subjects/[id]/page.js` is a dynamic segment that matches `/subjects/machine-learning`, `/subjects/react-nextjs`, etc., passing the segment as `params.id`.

**R10. What are `layout.js`, `loading.js` and `error.js`? [Intermediate]**
`layout.js` wraps all pages in its folder with shared UI such as the navigation bar. `loading.js` shows a loading state while a route segment loads, and `error.js` displays a fallback when an error occurs in that segment instead of crashing the whole app.

## Applied questions

**A1. How does this app calculate the quiz score? [Basic]**
`submit()` first checks that at least one option is selected, then counts how many answers equal `q.correct` and computes `percent = Math.round((correct / questions.length) * 100)`. Unanswered questions count as wrong. In the demo mixed run 3 of 10 were correct, giving `Score: 30%`; all A gave 40% and all correct gave 100% because the correct option is spread across A/B/C.

**A2. Where is progress stored, and how does the dashboard get it? [Intermediate]**
`submit()` pushes `{ subject, score, correct, total, date }` into the `results` array in `localStorage`; Submit is disabled after marking until **Retake quiz** is clicked. `app/dashboard/page.js` reads it with `JSON.parse(localStorage.getItem("results") || "[]")` inside `useEffect`, computes the average score and lists each attempt.

**A3. Why does the login/register form validate inputs? [Basic]**
Validation gives immediate feedback and stops empty names, invalid emails (no `@`) or passwords shorter than six characters from being saved. In `app/register/page.js`, invalid input sets an error message and returns before calling `localStorage.setItem`.

**A4. How does the search and topic filter work on `/subjects`? [Intermediate]**
The page keeps `search` and `topic` in `useState`. It filters `subjects` by checking the subject name against the lower-cased search text and matching the chosen topic (or `"All topics"`), then renders a `SubjectCard` for each matching subject.

**A5. How was the phone layout verified? [Basic]**
A browser was opened with a true 390 px viewport, and `document.documentElement.scrollWidth` was compared with `window.innerWidth`; both were 390, so there was no horizontal scroll. The resulting capture is `screenshots/12_homepage_phone.png`.

**A6. Is this login secure enough for a real school? [Intermediate]**
No. The demo stores the name, email and password in plain text in `localStorage` on one device. A real system needs a server-side database, hashed passwords, authentication sessions and access control.

**A7. How would you add a tenth question or a third subject? [Intermediate]**
Add another object with `id`, `text`, `options` and `correct` to the subject's `questions` array in `data/subjects.js`; the practice and quiz pages map over that array automatically. For a third subject, add a new subject object with at least three topics, notes and ten questions; the subjects list and dynamic `[id]` route pick it up without any routing change.

## Self-assessment table (fill honestly after testing yourself)

| Topic | Green (can explain) | Yellow (partly sure) | Red (must revise) |
|---|---|---|---|
| Components, JSX, props | [ ] | [ ] | [ ] |
| `useState` and `useEffect` | [ ] | [ ] | [ ] |
| Keys and conditional rendering | [ ] | [ ] | [ ] |
| App Router, dynamic `[id]`, layouts | [ ] | [ ] | [ ] |
| Score calculation and `localStorage` | [ ] | [ ] | [ ] |
| Validation, search/filter, responsive layout | [ ] | [ ] | [ ] |
