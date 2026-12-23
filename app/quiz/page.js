"use client";

import { useState } from "react";
import { subjects } from "../../data/subjects";
import QuizQuestion from "../../components/QuizQuestion";
import ProgressBar from "../../components/ProgressBar";

export default function Quiz() {
  const [subjectId, setSubjectId] = useState(subjects[0].id);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const questions = subjects.find((s) => s.id === subjectId).questions;

  const select = (index, option) => setAnswers({ ...answers, [index]: option });

  const submit = () => {
    const correct = questions.filter((q, i) => answers[i] === q.correct).length;
    const percent = Math.round((correct / questions.length) * 100);
    setScore(percent);
    const history = JSON.parse(localStorage.getItem("results") || "[]");
    history.push({ subject: subjectId, score: percent, date: new Date().toISOString() });
    localStorage.setItem("results", JSON.stringify(history));
  };

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Interactive quiz</h1>
      <select
        value={subjectId}
        onChange={(e) => { setSubjectId(e.target.value); setAnswers({}); setScore(null); }}
        className="rounded border p-2"
      >
        {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
      {questions.map((q, i) => (
        <QuizQuestion key={q.id} question={q} index={i} selected={answers[i]} onSelect={select} />
      ))}
      <button onClick={submit} className="rounded bg-indigo-600 px-4 py-2 text-white">Submit quiz</button>
      {score !== null && (
        <div className="space-y-2">
          <p className="text-lg font-semibold">Score: {score}%</p>
          <ProgressBar value={score} />
          <ul>
            {questions.map((q, i) => (
              <li key={q.id}>
                Q{i + 1}: {answers[i] === q.correct ? "Correct" : `Wrong — correct: ${q.options[q.correct]}`}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
