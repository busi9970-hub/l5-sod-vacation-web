# Web Technical Report — STUDY REFERENCE (rewrite in your own words)

## 1. Title page
Project: Smart School Learning and National Examination Revision Platform · Name: Birashoboka Gift Temoin · Class: L5 SOD A (World Mission High School) · Index: not provided — add from your school record · Module: React Development · Date: 23/12/2026 (working draft; final submission 08/01/2027) · Repo: https://github.com/busi9970-hub/l5-sod-vacation-web

## 2. Introduction
Students need one place to read materials, practise questions, take quizzes and see progress. The platform provides this in the browser without a paid backend.

## 3. Research and concepts
A component is a reusable UI function; JSX uses className and closed tags; props flow down from a parent and are read-only; state (useState) changes during use; useEffect reads saved data after render; keys identify list items; conditional rendering shows correct/wrong feedback. Next.js adds folder-based routes, page.js/layout.js, dynamic segments [id], Server Components by default and Client Components with "use client".

## 4. Tools
React, Next.js App Router, JavaScript, Tailwind CSS, localStorage, npm/Node.

## 5. Implementation
`create-next-app` with Tailwind; four reusable components (Navbar, SubjectCard, QuizQuestion, ProgressBar); pages for home, subjects, dynamic subject detail, practice, quiz, dashboard, login, register; loading.js and error.js; data in `data/subjects.js`. The quiz stores answers in state, calculates score = correct/total × 100 and saves results to localStorage; the dashboard reads them in useEffect.

## 6. Results and testing
All eleven required features were exercised at desktop and phone width; screenshots in `screenshots/` cover home, navigation, login, registration, dashboard, subject page, practice, quiz in progress, marked result, progress, search and mobile home.

## 7. Challenges and solutions
localStorage is unavailable during server rendering → read it inside useEffect in a Client Component. [Add two more real problems you met.]

## 8. Limitations and improvements
localStorage is device-only and not secure for real accounts; a database and real authentication are optional extensions after the required features work.

## 9. Conclusion
The project connected React fundamentals to a working App Router application and revised exam topics.

## 10. References and AI use log
nextjs.org learn course and App Router docs; React docs. AI use: 18–23/12/2026 | OpenCode AI assistant | Asked AI to explain concepts, debug errors and prepare the repository/README | Learned the project rubric and the six-date GitHub rule | Verified the outputs, saved real evidence and checked the documentation myself. The student must rewrite this report in their own words and sign the honesty declaration.
