import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

const statusColors = {
  applied: "blue",
  shortlisted: "orange",
  rejected: "red",
  hired: "green",
};

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const { data } = await api.get("/applications/my-applications");
        setApplications(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  if (loading) return <p>Loading your applications...</p>;

  return (
    <div className="my-applications-page">
      <h1>My Applications</h1>

      {applications.length === 0 ? (
        <p>You haven't applied to any jobs yet. <Link to="/jobs">Browse jobs</Link></p>
      ) : (
        <div className="applications-list">
          {applications.map((app) => (
            <div key={app._id} className="application-card">
              <h3>{app.job?.title || "Job removed"}</h3>
              <p>{app.job?.company} · {app.job?.location}</p>
              <span style={{ color: statusColors[app.status] }}>
                {app.status.toUpperCase()}
              </span>
              <p className="applied-date">
                Applied on {new Date(app.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyApplications;
