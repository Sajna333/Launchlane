import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/api";

const JobDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [coverLetter, setCoverLetter] = useState("");
  const [applying, setApplying] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const { data } = await api.get(`/jobs/${id}`);
        setJob(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate("/login");
      return;
    }
    setApplying(true);
    setMessage("");
    try {
      await api.post(`/applications/${id}`, { coverLetter });
      setMessage("Application submitted successfully!");
      setCoverLetter("");
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to apply.");
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <p>Loading job details...</p>;
  if (!job) return <p>Job not found.</p>;

  return (
    <div className="job-detail-page">
      <h1>{job.title}</h1>
      <p className="job-company">{job.company} · {job.location}</p>
      <div className="job-meta">
        <span>{job.type}</span>
        <span>{job.workMode}</span>
        {job.salaryMin > 0 && (
          <span>₹{job.salaryMin} - ₹{job.salaryMax}</span>
        )}
      </div>

      <h3>Description</h3>
      <p>{job.description}</p>

      {job.skillsRequired?.length > 0 && (
        <>
          <h3>Skills Required</h3>
          <div className="skills-tags">
            {job.skillsRequired.map((skill) => (
              <span key={skill} className="skill-tag">{skill}</span>
            ))}
          </div>
        </>
      )}

      {user?.role === "student" && (
        <form onSubmit={handleApply} className="apply-form">
          <h3>Apply for this position</h3>
          {message && <p className="info-text">{message}</p>}
          <textarea
            placeholder="Write a short cover letter (optional)"
            value={coverLetter}
            onChange={(e) => setCoverLetter(e.target.value)}
            rows={4}
          />
          <button type="submit" disabled={applying}>
            {applying ? "Submitting..." : "Apply Now"}
          </button>
        </form>
      )}

      {!user && (
        <p className="info-text">
          Please <a href="/login">login</a> as a student to apply.
        </p>
      )}
    </div>
  );
};

export default JobDetail;
