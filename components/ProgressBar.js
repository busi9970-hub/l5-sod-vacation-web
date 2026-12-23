export default function ProgressBar({ value }) {
  return (
    <div className="w-full rounded bg-slate-200">
      <div className="h-2 rounded bg-indigo-600" style={{ width: `${value}%` }} />
      <p className="text-sm">{value}%</p>
    </div>
  );
}
