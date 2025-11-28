import React, { useEffect, useState } from "react";

export default function Files() {
  const [files, setFiles] = useState([]);
  const [msg, setMsg] = useState("");

  const load = async () => {
    const res = await fetch("http://localhost:8081/api/files", {
      credentials: "include"
    });
    if (res.ok) {
      const data = await res.json();
      setFiles(data);
    } else if (res.status === 401) {
      setMsg("You must be logged in to view files.");
    } else {
      setMsg("Error fetching files");
    }
  };

  useEffect(() => { load(); }, []);

  const download = (filename) => {
    // open download URL in new tab to trigger browser download using session cookie
    // create an anchor to force download
    const url = `http://localhost:8081/api/files/download/${encodeURIComponent(filename)}`;
    // fetch and create blob to preserve session cookie -> easier: open in same origin with credentials,
    // but window.open won't send cookies for CORS. Instead perform fetch then create blob URL.
    fetch(url, { credentials: "include" })
      .then(res => {
        if (!res.ok) throw new Error("Download failed");
        return res.blob();
      })
      .then(blob => {
        const a = document.createElement("a");
        const blobUrl = window.URL.createObjectURL(blob);
        a.href = blobUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(blobUrl);
      })
      .catch(err => setMsg(err.message));
  };

  return (
    <div className="card">
      <h2>Uploaded Files</h2>
      {msg && <div style={{color:'red'}}>{msg}</div>}
      <button onClick={load}>Refresh</button>
      <ul>
        {files.map(f => (
          <li key={f} style={{marginTop:8}}>
            <span>{f}</span>
            <button style={{marginLeft:10}} onClick={() => download(f)}>Download</button>
          </li>
        ))}
      </ul>
      {files.length === 0 && <div>No files found</div>}
    </div>
  );
}
