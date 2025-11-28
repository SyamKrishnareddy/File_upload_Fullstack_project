import React, { useState } from "react";

export default function Home() {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");

  const upload = async (e) => {
    e.preventDefault();
    if (!file) return setMsg("Choose a file first");
    const form = new FormData();
    form.append("file", file);
    const res = await fetch("http://localhost:8081/api/files/upload", {
      method: "POST",
      credentials: "include",
      body: form
    });
    if (res.ok) {
      const data = await res.json();
      setMsg(`Uploaded: ${data.filename}`);
    } else {
      const err = await res.json();
      setMsg(err.message || "Upload failed");
    }
  };

  return (
    <div className="card">
      <h2>Upload a file (pdf, png, etc.)</h2>
      <form onSubmit={upload}>
        <input type="file" onChange={e => setFile(e.target.files[0])} />
        <button type="submit">Upload</button>
      </form>
      {msg && <div style={{marginTop:10}}>{msg}</div>}
    </div>
  );
}
