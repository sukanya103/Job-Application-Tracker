import React from "react";
import JobList from "../components/JobList";

export default function Dashboard({ applications }) {
  const stats = {
    Applied: applications.filter((a) => a.status === "Applied").length,
    Interview: applications.filter((a) => a.status === "Interview").length,
    Offer: applications.filter((a) => a.status === "Offer").length,
    Rejected: applications.filter((a) => a.status === "Rejected").length,
  };

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <div className="stats">
        {Object.entries(stats).map(([key, val]) => (
          <div key={key} className="stat-card">
            <h3>{key}</h3>
            <p>{val}</p>
          </div>
        ))}
      </div>
      <JobList />
    </div>
  );
}
