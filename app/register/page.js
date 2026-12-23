"use client";

import { useState } from "react";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!name || !email.includes("@") || password.length < 6) {
      setMessage("Name, a valid email and a password of 6+ characters are required.");
      return;
    }
    localStorage.setItem("user", JSON.stringify({ name, email, password }));
    setMessage("Account created. You can log in now.");
  };

  return (
    <form onSubmit={submit} className="max-w-sm space-y-3">
      <h1 className="text-2xl font-bold">Create account</h1>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="w-full rounded border p-2" />
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded border p-2" />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full rounded border p-2" />
      <button className="rounded bg-indigo-600 px-4 py-2 text-white">Register</button>
      <p>{message}</p>
    </form>
  );
}
