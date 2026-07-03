import { useState, useEffect } from "react";
import api from "../api/api";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [pendingJobs, setPendingJobs] = useState([]);
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState("pending");
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [statsRes, pendingRes, usersRes] = await Promise.all([
        api.get("/admin/stats"),
        api.get("/admin/jobs/pending"),
        api.get("/admin/users"),
      ]);
      setStats(statsRes.data);
      setPendingJobs(pendingRes.data);
      setUsers(usersRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const moderateJob = async (jobId, status) => {
    try {
      await api.put(`/admin/jobs/${jobId}/moderate`, { status });
      setPendingJobs((prev) => prev.filter((j) => j._id !== jobId));
    } catch (err) {
      console.error(err);
    }
  };

  const toggleBlockUser = async (userId, currentlyBlocked) => {
    try {
      const { data } = await api.put(`/admin/users/${userId}/block`, {
        isBlocked: !currentlyBlocked,
      });
      setUsers((prev) => prev.map((u) => (u._id === userId ? data : u)));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p>Loading admin dashboard...</p>;

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      {stats && (
        <div className="stats-grid">
          <div className="stat-card"><h3>{stats.totalUsers}</h3><p>Total Users</p></div>
          <div className="stat-card"><h3>{stats.totalJobs}</h3><p>Total Jobs</p></div>
          <div className="stat-card"><h3>{stats.pendingJobs}</h3><p>Pending Approval</p></div>
          <div className="stat-card"><h3>{stats.totalStudents}</h3><p>Students</p></div>
          <div className="stat-card"><h3>{stats.totalEmployers}</h3><p>Employers</p></div>
        </div>
      )}

      <div className="tabs">
        <button className={activeTab === "pending" ? "active" : ""} onClick={() => setActiveTab("pending")}>
          Pending Jobs ({pendingJobs.length})
        </button>
        <button className={activeTab === "users" ? "active" : ""} onClick={() => setActiveTab("users")}>
          Manage Users
        </button>
      </div>

      {activeTab === "pending" && (
        <div className="pending-jobs">
          {pendingJobs.length === 0 ? (
            <p>No jobs awaiting review.</p>
          ) : (
            pendingJobs.map((job) => (
              <div key={job._id} className="moderation-card">
                <h3>{job.title}</h3>
                <p>{job.company} · {job.location}</p>
                <p>Posted by: {job.postedBy?.name} ({job.postedBy?.email})</p>
                <p className="job-desc-preview">{job.description.slice(0, 150)}...</p>
                <div className="moderation-actions">
                  <button onClick={() => moderateJob(job._id, "approved")} className="btn-success">
                    Approve
                  </button>
                  <button onClick={() => moderateJob(job._id, "rejected")} className="btn-danger">
                    Reject
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === "users" && (
        <table className="jobs-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>{u.isBlocked ? "Blocked" : "Active"}</td>
                <td>
                  <button onClick={() => toggleBlockUser(u._id, u.isBlocked)}>
                    {u.isBlocked ? "Unblock" : "Block"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminDashboard;
