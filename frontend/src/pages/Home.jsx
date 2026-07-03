import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-page">
      <h1>Welcome to LaunchLane</h1>
      <p>The MERN-powered platform connecting students with real internships and jobs.</p>
      <div className="home-actions">
        <Link to="/jobs" className="btn-primary">Browse Jobs</Link>
        <Link to="/register" className="btn-secondary">Get Started</Link>
      </div>
    </div>
  );
};

export default Home;
