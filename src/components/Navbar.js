import React from "react";
import { Link } from "react-router-dom";

export default function Navbar({ user, onLogout }) {
  return (
    <nav>
      <div>
        <Link to="/">Home</Link>
        <Link to="/files">Files</Link>
        <Link to="/about">About</Link>
      </div>
      <div>
        {user ? (
          <>
            <span style={{marginRight: '10px'}}>Hi, {user.username}</span>
            <button onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
