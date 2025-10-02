import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import AddApplication from "./pages/AddApplication";
import JobDetail from "./components/JobDetail";
import NotFound from "./pages/NotFound";
import './App.css'

export default function App() {
  const [applications, setApplications] = useState([]);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard applications={applications} />} />
        <Route
          path="/applications"
          element={<Applications applications={applications} />}
        />
        <Route
          path="/applications/:id"
          element={<JobDetail applications={applications} />}
        />
        <Route
          path="/add"
          element={
            <AddApplication
              applications={applications}
              setApplications={setApplications}
            />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}
