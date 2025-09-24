import React, { useState } from "react";
import "./App.css"; // import CSS file

function App() {
  // --- State ---
  const [jobs, setJobs] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [assessments, setAssessments] = useState([]);

  const [jobTitle, setJobTitle] = useState("");
  const [candidateName, setCandidateName] = useState("");
  const [assessmentText, setAssessmentText] = useState("");

  // --- Handlers ---
  const addJob = () => {
    if (jobTitle.trim()) {
      setJobs([...jobs, { id: Date.now(), title: jobTitle, archived: false }]);
      setJobTitle("");
    }
  };

  const archiveJob = (id) => {
    setJobs(
      jobs.map((job) => (job.id === id ? { ...job, archived: true } : job))
    );
  };

  const addCandidate = () => {
    if (candidateName.trim() && jobs.length > 0) {
      setCandidates([
        ...candidates,
        {
          id: Date.now(),
          name: candidateName,
          stage: "Applied",
          jobId: jobs[0].id,
        },
      ]);
      setCandidateName("");
    }
  };

  const progressCandidate = (id) => {
    setCandidates(
      candidates.map((c) =>
        c.id === id
          ? {
              ...c,
              stage:
                c.stage === "Applied"
                  ? "Interview"
                  : c.stage === "Interview"
                  ? "Offer"
                  : "Hired",
            }
          : c
      )
    );
  };

  const addAssessment = () => {
    if (assessmentText.trim() && jobs.length > 0) {
      setAssessments([
        ...assessments,
        { id: Date.now(), jobId: jobs[0].id, text: assessmentText },
      ]);
      setAssessmentText("");
    }
  };

  return (
    <div className="app-container">
      <h1 className="app-title">HR Management Dashboard</h1>

      {/* Jobs Section */}
      <section className="card">
        <h2>Jobs</h2>
        <div className="form-row">
          <input
            className="input-box"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="Job Title"
          />
          <button className="btn btn-primary" onClick={addJob}>
            Add Job
          </button>
        </div>
        <ul className="list">
          {jobs.map((job) => (
            <li className="list-item" key={job.id}>
              {job.title}{" "}
              {job.archived && <span className="archived">(Archived)</span>}
              {!job.archived && (
                <button
                  className="btn btn-danger"
                  onClick={() => archiveJob(job.id)}
                >
                  Archive
                </button>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Candidates Section */}
      <section className="card">
        <h2>Candidates</h2>
        <div className="form-row">
          <input
            className="input-box"
            value={candidateName}
            onChange={(e) => setCandidateName(e.target.value)}
            placeholder="Candidate Name"
          />
          <button
            className="btn btn-success"
            onClick={addCandidate}
            disabled={jobs.length === 0}
          >
            Apply
          </button>
        </div>
        <ul className="list">
          {candidates.map((c) => (
            <li className="list-item" key={c.id}>
              <strong>{c.name}</strong> - Stage: {c.stage}
              <button
                className="btn btn-success"
                onClick={() => progressCandidate(c.id)}
              >
                Next Stage
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Assessments Section */}
      <section className="card">
        <h2>Assessments</h2>
        <div className="form-row">
          <input
            className="input-box"
            value={assessmentText}
            onChange={(e) => setAssessmentText(e.target.value)}
            placeholder="Assessment Question"
          />
          <button
            className="btn btn-purple"
            onClick={addAssessment}
            disabled={jobs.length === 0}
          >
            Add
          </button>
        </div>
        <ul className="list">
          {assessments.map((a) => (
            <li className="list-item" key={a.id}>
              {a.text}{" "}
              <em>
                (Job: {jobs.find((j) => j.id === a.jobId)?.title || "N/A"})
              </em>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default App;
