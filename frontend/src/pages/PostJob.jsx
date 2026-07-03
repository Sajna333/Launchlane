import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

const PostJob = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    company: "",
    location: "",
    type: "Internship",
    workMode: "On-site",
    skillsRequired: "",
    salaryMin: "",
    salaryMax: "",
    applicationDeadline: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const payload = {
        ...formData,
        skillsRequired: formData.skillsRequired
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        salaryMin: Number(formData.salaryMin) || 0,
        salaryMax: Number(formData.salaryMax) || 0,
      };
      await api.post("/jobs", payload);
      navigate("/employer/my-jobs");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to post job");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="post-job-page">
      <h1>Post a New Job</h1>
      <p className="info-text">
        Note: new listings require admin approval before they appear publicly.
      </p>
      <form onSubmit={handleSubmit} className="job-form">
        {error && <p className="error-text">{error}</p>}

        <label>Job Title</label>
        <input type="text" name="title" value={formData.title} onChange={handleChange} required />

        <label>Company Name</label>
        <input type="text" name="company" value={formData.company} onChange={handleChange} required />

        <label>Location</label>
        <input type="text" name="location" value={formData.location} onChange={handleChange} required />

        <label>Type</label>
        <select name="type" value={formData.type} onChange={handleChange}>
          <option value="Internship">Internship</option>
          <option value="Full-Time">Full-Time</option>
          <option value="Part-Time">Part-Time</option>
          <option value="Contract">Contract</option>
        </select>

        <label>Work Mode</label>
        <select name="workMode" value={formData.workMode} onChange={handleChange}>
          <option value="On-site">On-site</option>
          <option value="Remote">Remote</option>
          <option value="Hybrid">Hybrid</option>
        </select>

        <label>Skills Required (comma-separated)</label>
        <input
          type="text"
          name="skillsRequired"
          placeholder="React, Node.js, MongoDB"
          value={formData.skillsRequired}
          onChange={handleChange}
        />

        <label>Salary Range (optional)</label>
        <div className="salary-row">
          <input type="number" name="salaryMin" placeholder="Min" value={formData.salaryMin} onChange={handleChange} />
          <input type="number" name="salaryMax" placeholder="Max" value={formData.salaryMax} onChange={handleChange} />
        </div>

        <label>Application Deadline</label>
        <input type="date" name="applicationDeadline" value={formData.applicationDeadline} onChange={handleChange} />

        <label>Job Description</label>
        <textarea name="description" rows={6} value={formData.description} onChange={handleChange} required />

        <button type="submit" disabled={loading}>
          {loading ? "Posting..." : "Post Job"}
        </button>
      </form>
    </div>
  );
};

export default PostJob;
