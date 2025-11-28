import React, { useState } from "react";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");

  const upload = async (e) => {
    e.preventDefault();
    if (!file) {
      setMsg("Please select a file.");
      return;
    }

    const form = new FormData();
    form.append("file", file);

    const res = await fetch("http://localhost:8081/api/files/upload", {
      method: "POST",
      credentials: "include",
      body: form
    });

    if (res.ok) {
      const data = await res.json();
      setMsg(`Uploaded successfully: ${data.filename}`);
    } else {
      setMsg("Upload failed.");
    }
  };

  return (
    <div className="upload-card">
      <h2>Upload a File</h2>
      <p>You can upload PDF, PNG, JPEG, or text files.</p>

      {msg && <div className="msg">{msg}</div>}

      <form onSubmit={upload} className="upload-form">
        <input
          type="file"
          className="upload-input"
          onChange={e => setFile(e.target.files[0])}
        />
        <button className="btn-primary" type="submit">
          Upload File
        </button>
      </form>
    </div>
  );
}
