import React from "react";
import ApplicationCard from "../components/ApplicattionCard";

export default function Applications({ applications }) {
  return (
    <div className="applications">
      <h1>My Applications</h1>
      {applications.length === 0 ? (
        <p>No applications added yet.</p>
      ) : (
        applications.map(app => <ApplicationCard key={app.id} app={app} />)
      )}
    </div>
  );
}
