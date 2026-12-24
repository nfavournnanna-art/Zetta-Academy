import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AcademyPages.css";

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

    // Fetch only this student's applications from Express + MongoDB
    fetch("https://zetta-api.nfavournnanna.workers.dev
", {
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

  if (!user) return null;

  const latestApp = applications[0];

  return (
    <div className="za-page">
      {/* Top Student Bar */}
      <section
        className="za-hero"
        style={{ padding: "3rem 1.5rem", textAlign: "left" }}
      >
        <div
          style={{
            maxWidth: "1150px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <div>
            <span className="za-badge">Student Portal</span>
            <h1 style={{ fontSize: "2rem", margin: "0.25rem 0" }}>
              Welcome back, {user.fullName}
            </h1>
            <p style={{ margin: 0, fontSize: "0.95rem" }}>{user.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="za-btn-outline"
            style={{
              color: "#ffffff",
              borderColor: "#475569",
              background: "transparent",
              cursor: "pointer",
            }}
          >
            Log Out
          </button>
        </div>
      </section>

      <div className="za-container">
        {/* 3 Overview Cards */}
        <div className="za-grid" style={{ marginBottom: "3rem" }}>
          <div className="za-card">
            <span className="za-pill" style={{ alignSelf: "flex-start" }}>
              Current Program
            </span>
            <h3 style={{ marginTop: "0.75rem" }}>
              {latestApp ? latestApp.program : "No Program Selected"}
            </h3>
            <p style={{ margin: 0 }}>
              {latestApp
                ? `Applied on ${new Date(latestApp.createdAt).toLocaleDateString()}`
                : "Explore our bootcamps or 1-on-1 coaching to begin."}
            </p>
          </div>

          <div className="za-card">
            <span className="za-pill" style={{ alignSelf: "flex-start" }}>
              Application Status
            </span>
            <h3 style={{ marginTop: "0.75rem" }}>
              {latestApp ? latestApp.status : "Not Started"}
            </h3>
            <p style={{ margin: 0 }}>
              {latestApp?.status === "Paid"
                ? "Full curriculum and live class links unlocked."
                : "Complete your application or tuition payment to unlock classes."}
            </p>
          </div>

          <div className="za-card">
            <span className="za-pill" style={{ alignSelf: "flex-start" }}>
              Quick Actions
            </span>
            <h3 style={{ marginTop: "0.75rem" }}>Need Guidance?</h3>
            <div
              style={{
                display: "flex",
                gap: "0.75rem",
                flexWrap: "wrap",
                marginTop: "0.5rem",
              }}
            >
              <Link
                to="/apply"
                className="za-btn-primary"
                style={{ padding: "0.6rem 1rem", fontSize: "0.9rem" }}
              >
                New Application
              </Link>
              <Link
                to="/coaching"
                className="za-btn-outline"
                style={{ padding: "0.6rem 1rem", fontSize: "0.9rem" }}
              >
                Book 1-on-1
              </Link>
            </div>
          </div>
        </div>

        {/* Applications & Enrollments History */}
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>
          My Applications & Enrollments
        </h2>
        <div className="za-card" style={{ overflowX: "auto" }}>
          {loading ? (
            <p>Loading your records...</p>
          ) : applications.length === 0 ? (
            <p style={{ margin: 0 }}>
              You haven't submitted any applications yet.{" "}
              <Link to="/bootcamps">Browse Bootcamps</Link> to get started.
            </p>
          ) : (
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                textAlign: "left",
              }}
            >
              <thead>
                <tr style={{ borderBottom: "2px solid #e2e8f0" }}>
                  <th style={{ padding: "0.75rem" }}>Program / Track</th>
                  <th style={{ padding: "0.75rem" }}>Date Submitted</th>
                  <th style={{ padding: "0.75rem" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr
                    key={app._id}
                    style={{ borderBottom: "1px solid #f1f5f9" }}
                  >
                    <td style={{ padding: "0.75rem", fontWeight: 600 }}>
                      {app.program}
                    </td>
                    <td style={{ padding: "0.75rem", color: "#475569" }}>
                      {new Date(app.createdAt).toLocaleDateString()}
                    </td>
                    <td style={{ padding: "0.75rem" }}>
                      <span className="za-pill">{app.status}</span>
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
