import React from "react";
import { Link } from "react-router-dom";

export default function ApplicationCard({ app }) {
  return (
    <div className="card">
      <h3>{app.company} - {app.role}</h3>
      <p>Status: {app.status}</p>
      <p>Applied on: {app.date}</p>
      <Link to={`/applications/${app.id}`}>View Details</Link>
    </div>
  );
}
