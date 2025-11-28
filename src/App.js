import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./components/Navbar";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Home from "./components/Home";
import Files from "./components/Files";
import About from "./components/About";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // check session
    fetch("http://localhost:8081/api/auth/me", {
      credentials: "include",
    })
      .then(res => res.json())
      .then(data => {
        if (data.loggedIn) setUser({ username: data.username });
      })
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    await fetch("http://localhost:8081/api/auth/logout", {
      method: "POST",
      credentials: "include"
    });
    setUser(null);
  };

  return (
    <Router>
      <NavBar user={user} onLogout={handleLogout} />
      <div className="container">
        <Routes>
          <Route path="/" element={user ? <Home /> : <Navigate to="/login" />} />
          <Route path="/login" element={<Login onLogin={setUser} />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/files" element={user ? <Files /> : <Navigate to="/login" />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<div>Not found</div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
