import React from "react";
import { useParams, Link } from "react-router-dom";

export default function JobDetail({ applications }) {
  const { id } = useParams();
  const app = applications.find((a) => a.id === id);

  if (!app) {
    return <p>Application not found!</p>;
  }

  return (
    <div className="detail">
      <h2>{app.company} - {app.role}</h2>
      <p>Status: {app.status}</p>
      <p>Date: {app.date}</p>
      <p>Notes: {app.notes}</p>
      <Link to="/applications">Back to Applications</Link>
    </div>
  );
}
