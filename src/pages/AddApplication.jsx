import React from "react";
import ApplicationForm from "../components/ApplicationForm";

export default function AddApplication({ applications, setApplications }) {
  return (
    <div className="add-app">
      <h1>Add New Application</h1>
      <ApplicationForm applications={applications} setApplications={setApplications} />
    </div>
  );
}
