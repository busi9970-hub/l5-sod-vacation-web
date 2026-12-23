"use client";

import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!email || !password) { setMessage("Enter your email and password."); return; }
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (!user || user.email !== email || user.password !== password) {
      setMessage("No account found with those details.");
      return;
    }
    setMessage("Logged in.");
  };

  return (
    <form onSubmit={submit} className="max-w-sm space-y-3">
      <h1 className="text-2xl font-bold">Log in</h1>
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded border p-2" />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full rounded border p-2" />
      <button className="rounded bg-indigo-600 px-4 py-2 text-white">Log in</button>
      <p>{message}</p>
    </form>
  );
}
