import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import JobList from "./pages/JobList";
import JobDetail from "./pages/JobDetail";
import PostJob from "./pages/PostJob";
import EmployerJobs from "./pages/EmployerJobs";
import MyApplications from "./pages/MyApplications";
import AdminDashboard from "./pages/AdminDashboard";
import Unauthorized from "./pages/Unauthorized";

import "./App.css";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/jobs" element={<JobList />} />
            <Route path="/jobs/:id" element={<JobDetail />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            {/* Student-only */}
            <Route
              path="/my-applications"
              element={
                <ProtectedRoute allowedRoles={["student"]}>
                  <MyApplications />
                </ProtectedRoute>
              }
            />

            {/* Employer-only */}
            <Route
              path="/employer/post-job"
              element={
                <ProtectedRoute allowedRoles={["employer"]}>
                  <PostJob />
                </ProtectedRoute>
              }
            />
            <Route
              path="/employer/my-jobs"
              element={
                <ProtectedRoute allowedRoles={["employer"]}>
                  <EmployerJobs />
                </ProtectedRoute>
              }
            />

            {/* Admin-only */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
