import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>Job Tracker</h2>
      <ul>
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/applications">Applications</Link></li>
        <li><Link to="/add">Add Application</Link></li>
      </ul>
    </nav>
  );
}

