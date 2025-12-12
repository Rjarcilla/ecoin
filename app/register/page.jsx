"use client";
import { useState } from "react";
import axios from "axios";
import Link from "next/link";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/auth/register", {
  email,
  password,
});
      setMsg("Account created! You can now log in.");
    } catch (err) {
      setMsg("Registration failed.");
    }
  };

  return (
    <div className="w-full max-w-sm bg-white shadow p-6 rounded-xl">
      <h1 className="text-2xl font-bold mb-4">Create Account</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          className="border p-2 rounded"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="border p-2 rounded"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="bg-black text-white p-2 rounded">Register</button>
      </form>

      <p className="text-sm mt-3">
        Already have an account?{" "}
        <Link className="underline" href="/login">Login</Link>
      </p>

      {msg && <p className="mt-3 text-center">{msg}</p>}
    </div>
  );
}
