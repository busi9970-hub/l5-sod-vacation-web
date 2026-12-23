"use client";

import { useEffect, useState } from "react";
import ProgressBar from "../../components/ProgressBar";

export default function Dashboard() {
  const [results, setResults] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    setResults(JSON.parse(localStorage.getItem("results") || "[]"));
    setUser(JSON.parse(localStorage.getItem("user") || "null"));
  }, []);

  const average = results.length
    ? Math.round(results.reduce((sum, r) => sum + r.score, 0) / results.length)
    : 0;

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p>{user ? `Welcome, ${user.name}` : "No user saved yet — register or log in."}</p>
      <p>Quizzes taken: {results.length}</p>
      <ProgressBar value={average} />
      <ul className="space-y-1">
        {results.map((r, i) => <li key={i}>{r.subject}: {r.score}% on {new Date(r.date).toLocaleDateString()}</li>)}
      </ul>
    </section>
  );
}
