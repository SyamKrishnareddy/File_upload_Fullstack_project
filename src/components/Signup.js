import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:8081/api/auth/signup", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ username, password })
    });
    if (res.ok) {
      setMsg("Account created. You can login now.");
      setTimeout(()=>nav("/login"), 1000);
    } else {
      const err = await res.json();
      setMsg(err.message || "Signup failed");
    }
  };

  return (
    <div className="card">
      <h2>Sign Up</h2>
      {msg && <div>{msg}</div>}
      <form onSubmit={submit}>
        <label>Username</label>
        <input value={username} onChange={e=>setUsername(e.target.value)} required />
        <label>Password</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button type="submit">Create account</button>
      </form>
    </div>
  );
}
