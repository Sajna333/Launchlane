import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">LaunchLane</Link>

      <div className="navbar-links">
        <Link to="/jobs">Browse Jobs</Link>

        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {user?.role === "student" && (
          <Link to="/my-applications">My Applications</Link>
        )}

        {user?.role === "employer" && (
          <>
            <Link to="/employer/post-job">Post a Job</Link>
            <Link to="/employer/my-jobs">My Jobs</Link>
          </>
        )}

        {user?.role === "admin" && (
          <Link to="/admin">Admin Dashboard</Link>
        )}

        {user && (
          <>
            <span className="navbar-user">Hi, {user.name}</span>
            <button onClick={handleLogout} className="btn-link">Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
