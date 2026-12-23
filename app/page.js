import Link from "next/link";

export default function Home() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Smart School Revision Platform</h1>
      <p>Learn your L5 SOD subjects, practise exam questions, take quizzes and track your progress.</p>
      <div className="flex gap-4">
        <Link href="/subjects" className="rounded bg-indigo-600 px-4 py-2 text-white">Start with subjects</Link>
        <Link href="/quiz" className="rounded border px-4 py-2">Take a quiz</Link>
      </div>
    </section>
  );
}
