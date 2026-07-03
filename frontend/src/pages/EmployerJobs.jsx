import { useState, useEffect } from "react";
import api from "../api/api";

const statusColors = {
  pending: "orange",
  approved: "green",
  rejected: "red",
  closed: "gray",
};

const EmployerJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicants, setApplicants] = useState([]);

  const fetchJobs = async () => {
    try {
      const { data } = await api.get("/jobs/employer/my-jobs");
      setJobs(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const viewApplicants = async (job) => {
    setSelectedJob(job);
    try {
      const { data } = await api.get(`/applications/job/${job._id}`);
      setApplicants(data);
    } catch (err) {
      console.error(err);
    }
  };

  const updateApplicationStatus = async (applicationId, status) => {
    try {
      await api.put(`/applications/${applicationId}/status`, { status });
      setApplicants((prev) =>
        prev.map((a) => (a._id === applicationId ? { ...a, status } : a))
      );
    } catch (err) {
      console.error(err);
    }
  };

  const deleteJob = async (jobId) => {
    if (!window.confirm("Delete this job listing?")) return;
    try {
      await api.delete(`/jobs/${jobId}`);
      setJobs((prev) => prev.filter((j) => j._id !== jobId));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p>Loading your jobs...</p>;

  return (
    <div className="employer-jobs-page">
      <h1>My Job Listings</h1>

      {jobs.length === 0 ? (
        <p>You haven't posted any jobs yet.</p>
      ) : (
        <table className="jobs-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
              <th>Applicants</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job._id}>
                <td>{job.title}</td>
                <td style={{ color: statusColors[job.status] }}>{job.status}</td>
                <td>{job.applicantsCount}</td>
                <td>
                  <button onClick={() => viewApplicants(job)}>View Applicants</button>
                  <button onClick={() => deleteJob(job._id)} className="btn-danger">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {selectedJob && (
        <div className="applicants-panel">
          <h2>Applicants for: {selectedJob.title}</h2>
          {applicants.length === 0 ? (
            <p>No applicants yet.</p>
          ) : (
            applicants.map((app) => (
              <div key={app._id} className="applicant-card">
                <p><strong>{app.applicant.name}</strong> ({app.applicant.email})</p>
                {app.applicant.skills?.length > 0 && (
                  <p>Skills: {app.applicant.skills.join(", ")}</p>
                )}
                {app.coverLetter && <p className="cover-letter">"{app.coverLetter}"</p>}
                <p>Status:
                  <select
                    value={app.status}
                    onChange={(e) => updateApplicationStatus(app._id, e.target.value)}
                  >
                    <option value="applied">Applied</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="rejected">Rejected</option>
                    <option value="hired">Hired</option>
                  </select>
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default EmployerJobs;
