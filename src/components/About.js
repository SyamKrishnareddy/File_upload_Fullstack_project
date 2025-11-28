import React from "react";
export default function About() {
  return (
    <div className="card">
      <h2>About this project</h2>
      <p>This demo shows uploading PDF/PNG files to a Spring Boot backend and listing/downloading them from a React frontend. Authentication is a simple signup/login stored in H2 DB; sessions are used to protect file endpoints.</p>
    </div>
  );
}
