"use client";

import { useState } from "react";
import { subjects } from "../../data/subjects";

export default function Practice() {
  const [subjectId, setSubjectId] = useState(subjects[0].id);
  const subject = subjects.find((s) => s.id === subjectId);

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Practice questions</h1>
      <select value={subjectId} onChange={(e) => setSubjectId(e.target.value)} className="rounded border p-2">
        {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
      <ol className="space-y-2">
        {subject.questions.map((q) => <li key={q.id} className="rounded border bg-white p-3">{q.text}</li>)}
      </ol>
    </section>
  );
}
