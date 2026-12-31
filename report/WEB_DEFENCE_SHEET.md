# Web / React — live defence sheet (Section 10.3)

Study material for the presentation. Practise answering these aloud without reading your notes, then demonstrate the running application from the repository.

## What to show in 2–3 minutes

1. Open `http://localhost:3000` (run `npm install` then `npm run dev` if needed) and show the homepage and shared navigation bar (`screenshots/01_homepage.png`, `02_navigation.png`).
2. Open `/subjects`, type a search term and choose a topic filter, then click through to `/subjects/machine-learning` to show the dynamic route.
3. Open `/register`, create a fictional demo account, then open `/login` and sign in.
4. Open `/quiz`, select answers, click **Submit quiz**, point to the score, progress bar and per-question "Correct" / "Wrong — correct: …" feedback.
5. Open `/dashboard` and show the saved attempt and average from `localStorage`.
6. Resize to a phone viewport (~390 px) and show no horizontal scroll.
7. Show `screenshots/01–12.png` and explain that each one came from a real browser run.

## Questions you must answer without notes

**Why did you use Next.js App Router?** Folder structure gives routes directly (`app/quiz/page.js` → `/quiz`), `layout.js` shares the navigation bar across pages, `[id]` gives dynamic subject pages, and `loading.js`/`error.js` handle loading and errors.

**What is the difference between props and state?** Props are read-only inputs passed from a parent to a child (for example `question` into `QuizQuestion`); state is owned by a component and changes when a setter from `useState` is called (for example `answers` in `Quiz`).

**Why is `"use client"` needed on some pages?** App Router components are Server Components by default. Any file using `useState`, `useEffect`, click handlers or `localStorage` must be a Client Component marked `"use client"`.

**Why do you read `localStorage` inside `useEffect`?** `localStorage` belongs to the browser; it does not exist on the server during rendering. `useEffect` runs after the component mounts in the browser, so the read is safe.

**How is the score calculated and saved?** An empty submission is blocked; `correct` counts answers equal to `q.correct`; `percent = Math.round(correct / questions.length * 100)`; the result object `{ subject, score, correct, total, date }` is appended to the `results` array in `localStorage`, and Submit is disabled until **Retake quiz** is clicked.

**What does `key={q.id}` do?** It gives each rendered question a stable identity so React tracks its state correctly across re-renders.

**What is conditional rendering in your quiz?** The score, `ProgressBar` and correct/wrong list are rendered only when `score !== null`, i.e. after clicking **Submit quiz**.

**Why is the login not real authentication?** It only checks validation rules and writes a demo user object to `localStorage` in plain text on one device. Real authentication needs a server, hashed passwords and sessions.

**What is one honest limitation and one improvement?** Progress does not leave the device and there is no database; a real school deployment would need a database, secure authentication and teacher-reviewed question banks.

## Small live change to practise

Add one new multiple-choice question to the `questions` array of a subject in `data/subjects.js` (with a unique `id`, `text`, `options`, and `correct` index), then reload `/practice` and `/quiz` to show that both pages pick it up automatically. Explain why no route or component file had to change: both pages map over `subject.questions` and use `key={q.id}`.
