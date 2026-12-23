import Link from "next/link";

export default function SubjectCard({ subject }) {
  return (
    <article className="rounded-lg border bg-white p-4 shadow">
      <h2 className="text-lg font-semibold">{subject.name}</h2>
      <p className="text-sm text-slate-600">{subject.topics.length} topics</p>
      <Link href={`/subjects/${subject.id}`} className="text-indigo-700 underline">
        Open subject
      </Link>
    </article>
  );
}
