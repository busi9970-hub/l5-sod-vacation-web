"use client";

import { useState } from "react";
import { subjects } from "../../data/subjects";
import QuizQuestion from "../../components/QuizQuestion";
import ProgressBar from "../../components/ProgressBar";

export default function Quiz() {
  const [subjectId, setSubjectId] = useState(subjects[0].id);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [message, setMessage] = useState("");
  const questions = subjects.find((s) => s.id === subjectId).questions;
  const answeredCount = Object.keys(answers).length;

  const select = (index, option) => {
    if (score !== null) return; // lock answers after submission until retake
    setAnswers({ ...answers, [index]: option });
    setMessage("");
  };

  const changeSubject = (id) => {
    setSubjectId(id);
    setAnswers({});
    setScore(null);
    setCorrectCount(0);
    setMessage("");
  };

  const submit = () => {
    if (answeredCount === 0) {
      setMessage("Select at least one answer before submitting.");
      return;
    }
    const correct = questions.filter((q, i) => answers[i] === q.correct).length;
    const percent = Math.round((correct / questions.length) * 100);
    setScore(percent);
    setCorrectCount(correct);
    const history = JSON.parse(localStorage.getItem("results") || "[]");
    history.push({ subject: subjectId, score: percent, correct, total: questions.length, date: new Date().toISOString() });
    localStorage.setItem("results", JSON.stringify(history));
  };

  const retake = () => {
    setAnswers({});
    setScore(null);
    setCorrectCount(0);
    setMessage("");
  };

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Interactive quiz</h1>
      <div className="flex flex-wrap items-center gap-3">
        <select
          value={subjectId}
          onChange={(e) => changeSubject(e.target.value)}
          className="rounded border p-2"
        >
          {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <p className="text-sm text-slate-600">
          Answered {answeredCount} / {questions.length}
          {answeredCount < questions.length && score === null ? " · unanswered questions are marked wrong" : ""}
        </p>
      </div>

      {questions.map((q, i) => (
        <QuizQuestion key={q.id} question={q} index={i} selected={answers[i]} onSelect={select} />
      ))}

      {message && <p className="text-sm font-medium text-red-700">{message}</p>}

      <div className="flex gap-3">
        <button
          onClick={submit}
          disabled={score !== null}
          className="rounded bg-indigo-600 px-4 py-2 text-white disabled:opacity-50"
        >
          Submit quiz
        </button>
        {score !== null && (
          <button onClick={retake} className="rounded border border-indigo-600 px-4 py-2 text-indigo-700">
            Retake quiz
          </button>
        )}
      </div>

      {score !== null && (
        <div className="space-y-2 rounded border bg-white p-4">
          <p className="text-lg font-semibold">Score: {score}%</p>
          <p className="text-sm text-slate-600">{correctCount} correct out of {questions.length} · {questions.length - answeredCount} unanswered</p>
          <ProgressBar value={score} />
          <ul className="space-y-1">
            {questions.map((q, i) => {
              const isCorrect = answers[i] === q.correct;
              const chosen = answers[i] === undefined ? "Unanswered" : q.options[answers[i]];
              return (
                <li key={q.id} className={isCorrect ? "text-green-800" : "text-red-800"}>
                  Q{i + 1}: {isCorrect ? "Correct" : `Wrong — you chose "${chosen}", correct: "${q.options[q.correct]}"`}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
