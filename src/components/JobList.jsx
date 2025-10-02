import React, { useEffect, useState } from "react";
import axios from "axios";
import "./joblist.css";

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await axios.get(
          "https://remotive.com/api/remote-jobs?limit=6"
        );

        if (response.data.jobs) {
          setJobs(response.data.jobs);
        } else {
          setError("No jobs found in the API response");
        }
      } catch (err) {
        setError("Failed to fetch jobs. Try again later.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  return (
    <div className="job-list">
      <h2>🌍 Latest Remote Jobs</h2>

      {loading && <p>Loading jobs...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && jobs.length === 0 && <p>No jobs available.</p>}

      <div className="job-grid">
        {jobs.map((job) => (
          <div key={job.id} className="job-card">
            <h4 className="job-title">{job.title}</h4>
            <p className="job-company">{job.company_name}</p>
            <a
              href={job.url}
              target="_blank"
              rel="noreferrer"
              className="job-link"
            >
              View Job
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
