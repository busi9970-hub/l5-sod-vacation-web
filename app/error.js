"use client";

export default function Error({ error, reset }) {
  return (
    <div className="rounded border border-red-300 bg-red-50 p-4">
      <h2 className="font-bold">Something went wrong</h2>
      <p>{error.message}</p>
      <button onClick={reset} className="mt-2 rounded border px-3 py-1">Try again</button>
    </div>
  );
}
