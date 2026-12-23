import { notFound } from "next/navigation";
import { subjects } from "../../../data/subjects";

export default function SubjectPage({ params }) {
  const subject = subjects.find((s) => s.id === params.id);
  if (!subject) notFound();

  return (
    <article className="space-y-3">
      <h1 className="text-2xl font-bold">{subject.name}</h1>
      <p>Learning materials for this subject. Read each note before you take the quiz.</p>
      <ul className="list-disc space-y-2 pl-6">
        {(subject.materials || []).map((m) => (
          <li key={m.title}>
            <strong>{m.title}</strong> — {m.note}
          </li>
        ))}
      </ul>
    </article>
  );
}
