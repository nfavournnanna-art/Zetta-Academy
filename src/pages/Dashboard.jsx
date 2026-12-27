import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css";

const API_BASE = "https://zetta-web.nfavournnanna" + ".workers.dev";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (!token || !savedUser) {
      navigate("/login");
      return;
    }

    setUser(JSON.parse(savedUser));

    fetch(`${API_BASE}/api/my-applications`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setApplications(data.data);
      })
      .catch((err) => console.error("Dashboard fetch error:", err))
      .finally(() => setLoading(false));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const getStatusBadgeClass = (status) => {
    const s = (status || "").toLowerCase();
    if (s === "approved") return "st-badge st-badge-approved";
    if (s === "paid") return "st-badge st-badge-paid";
    if (s === "rejected") return "st-badge st-badge-rejected";
    return "st-badge st-badge-submitted";
  };

  if (!user) return null;

  const latestApp = applications[0];
  const initial = (user.fullName || user.email || "S").charAt(0).toUpperCase();

  return (
    <div className="student-dashboard">
      {/* Top Student Hero Banner */}
      <section className="student-hero">
        <div className="student-hero-inner">
          <div className="student-profile-group">
            <div className="student-avatar">{initial}</div>
            <div>
              <span className="student-portal-tag">Student Portal</span>
              <h1>Welcome back, {user.fullName}</h1>
              <p className="student-hero-email">{user.email}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="student-logout-btn"
          >
            Log Out
          </button>
        </div>
      </section>

      <div className="student-container">
        {/* 3 Overview Cards */}
        <div className="student-kpi-grid">
          <div className="student-card student-kpi-card">
            <div>
              <span className="student-card-label">Current Program</span>
              <h3>
                {latestApp
                  ? latestApp.program || latestApp.course
                  : "No Program Selected"}
              </h3>
            </div>
            <p className="student-card-desc">
              {latestApp
                ? `Applied on ${new Date(latestApp.createdAt).toLocaleDateString("en-NG")}`
                : "Explore our bootcamps or 1-on-1 coaching to begin."}
            </p>
          </div>

          <div className="student-card student-kpi-card">
            <div>
              <span className="student-card-label">Application Status</span>
              <h3>{latestApp ? latestApp.status : "Not Started"}</h3>
            </div>
            <p className="student-card-desc">
              {latestApp?.status === "Approved" || latestApp?.status === "Paid"
                ? "Your application is approved! Check your email for onboarding details."
                : "Complete your application or await admin review to unlock classes."}
            </p>
          </div>

          <div className="student-card student-kpi-card">
            <div>
              <span className="student-card-label">Quick Actions</span>
              <h3>Need Guidance?</h3>
            </div>
            <div className="student-actions-row">
              <Link to="/apply" className="student-btn-primary">
                New Application
              </Link>
              <Link to="/coaching" className="student-btn-outline">
                Book 1-on-1
              </Link>
            </div>
          </div>
        </div>

        {/* Applications & Enrollments History */}
        <div className="student-section-header">
          <h2>My Applications & Enrollments</h2>
        </div>

        <div className="student-card">
          {loading ? (
            <div className="student-empty-state">
              <p>Loading your records...</p>
            </div>
          ) : applications.length === 0 ? (
            <div className="student-empty-state">
              <p>You haven't submitted any applications yet.</p>
              <Link to="/bootcamps" className="student-btn-primary">
                Browse Bootcamps
              </Link>
            </div>
          ) : (
            <table className="student-table">
              <thead>
                <tr>
                  <th>Program / Track</th>
                  <th>Date Submitted</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app._id}>
                    <td data-label="Program / Track">
                      <strong>{app.program || app.course || "Bootcamp"}</strong>
                    </td>
                    <td data-label="Date Submitted">
                      {new Date(app.createdAt).toLocaleDateString("en-NG")}
                    </td>
                    <td data-label="Status">
                      <span className={getStatusBadgeClass(app.status)}>
                        {app.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
