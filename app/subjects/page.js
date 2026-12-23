"use client";

import { useState } from "react";
import { subjects } from "../../data/subjects";
import SubjectCard from "../../components/SubjectCard";

export default function Subjects() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");

  const filtered = subjects.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) &&
      (topic === "all" || s.topics.includes(topic))
  );

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Subjects</h1>
      <div className="flex flex-wrap gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search subjects"
          className="rounded border p-2"
        />
        <select value={topic} onChange={(e) => setTopic(e.target.value)} className="rounded border p-2">
          <option value="all">All topics</option>
          {subjects.flatMap((s) => s.topics).map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((s) => <SubjectCard key={s.id} subject={s} />)}
      </div>
    </section>
  );
}
