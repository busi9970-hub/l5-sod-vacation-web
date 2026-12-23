import Link from "next/link";

export default function Navbar() {
  const links = [
    ["Home", "/"], ["Subjects", "/subjects"], ["Practice", "/practice"],
    ["Quiz", "/quiz"], ["Dashboard", "/dashboard"], ["Login", "/login"], ["Register", "/register"],
  ];
  return (
    <header className="bg-indigo-900 text-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap gap-4 p-4">
        <span className="font-bold">Smart School</span>
        {links.map(([label, href]) => (
          <Link key={href} href={href} className="hover:underline">{label}</Link>
        ))}
      </nav>
    </header>
  );
}
