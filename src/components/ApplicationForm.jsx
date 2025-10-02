import React, { useState } from "react";

export default function ApplicationForm({ applications, setApplications }) {
  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "Applied",
    date: "",
    notes: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newApp = { ...form, id: Date.now().toString() };
    setApplications([...applications, newApp]);
    setForm({ company: "", role: "", status: "Applied", date: "", notes: "" });
    alert("Application Added!");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <label>Company:</label>
      <input type="text" name="company" value={form.company} onChange={handleChange} required />

      <label>Role:</label>
      <input type="text" name="role" value={form.role} onChange={handleChange} required />

      <label>Status:</label>
      <select name="status" value={form.status} onChange={handleChange}>
        <option>Applied</option>
        <option>Interview</option>
        <option>Offer</option>
        <option>Rejected</option>
      </select>

      <label>Date:</label>
      <input type="date" name="date" value={form.date} onChange={handleChange} required />

      <label>Notes:</label>
      <textarea name="notes" value={form.notes} onChange={handleChange}></textarea>

      <button type="submit">Add Application</button>
    </form>
  );
}
