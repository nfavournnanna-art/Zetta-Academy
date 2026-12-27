import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

const API_BASE = "https://zetta-web.nfavournnanna" + ".workers.dev";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [data, setData] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const getToken = () =>
    localStorage.getItem("token") ||
    localStorage.getItem("zetta_admin_token") ||
    localStorage.getItem("authToken");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("zetta_admin_token");
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    navigate("/login");
  };

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = getToken();
        if (!token) {
          navigate("/login");
          return;
        }

        const res = await fetch(`${API_BASE}/api/admin/overview`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const json = await res.json();

        if (res.status === 401 || res.status === 403) {
          navigate("/login");
          return;
        }

        if (!res.ok || !json.serverHealth) {
          setErrorMsg(
            json.message ||
              json.error ||
              `Server returned status ${res.status}`,
          );
          setLoading(false);
          return;
        }

        setData(json);
      } catch (err) {
        console.error("Dashboard fetch failed:", err);
        setErrorMsg("Network error connecting to Zetta Academy backend.");
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, [navigate]);

  const handleStatusChange = async (fullId, newStatus) => {
    if (!fullId) return;
    setUpdatingId(fullId);
    try {
      const res = await fetch(`${API_BASE}/api/admin/applications/${fullId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setData((prev) => ({
          ...prev,
          recentPayments: prev.recentPayments.map((item) =>
            item.fullId === fullId ? { ...item, status: newStatus } : item,
          ),
        }));
      } else {
        alert(json.message || "Could not update application status.");
      }
    } catch {
      alert("Network error updating status.");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <div className="admin-state-screen">Loading Zetta Academy Admin...</div>
    );
  }

  if (errorMsg || !data) {
    return (
      <div className="admin-state-screen">
        <h3>Unable to load dashboard data</h3>
        <p style={{ color: "#dc2626", marginTop: "0.5rem" }}>{errorMsg}</p>
      </div>
    );
  }

  const isOnline = data.serverHealth.status === "Online";

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div>
          <h2 className="admin-sidebar-title">Zetta Academy</h2>
          <div className="admin-nav-list">
            {["overview", "students", "courses", "logs"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`admin-nav-btn ${activeTab === tab ? "active" : ""}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <button onClick={handleLogout} className="admin-logout-btn">
          Log Out
        </button>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {/* Top Server Health Banner */}
        <div className="admin-card admin-health-banner">
          <div>
            <strong>Backend Status: </strong>
            <span className={isOnline ? "status-online" : "status-offline"}>
              ● {data.serverHealth.status}
            </span>
          </div>
          <div>
            Uptime: <strong>{data.serverHealth.uptimeRatio}%</strong>
          </div>
          <div>
            Latency: <strong>{data.serverHealth.responseTimeMs} ms</strong>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="admin-kpi-grid">
          <div className="admin-card admin-kpi-card">
            <div className="admin-kpi-label">Total Students</div>
            <div className="admin-kpi-value">{data.stats.totalStudents}</div>
          </div>
          <div className="admin-card admin-kpi-card">
            <div className="admin-kpi-label">Applications</div>
            <div className="admin-kpi-value">{data.stats.activeCourses}</div>
          </div>
          <div className="admin-card admin-kpi-card">
            <div className="admin-kpi-label">Inquiries</div>
            <div className="admin-kpi-value">{data.stats.monthlyRevenue}</div>
          </div>
        </div>

        {/* Students Panel */}
        {(activeTab === "overview" || activeTab === "students") && (
          <section className="admin-card">
            <h3>Recent Registered Users</h3>
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recentStudents.map((s) => (
                    <tr key={s.id}>
                      <td>{s.name}</td>
                      <td>{s.course}</td>
                      <td>{s.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Applications Panel */}
        {(activeTab === "overview" || activeTab === "courses") && (
          <section className="admin-card">
            <h3>Recent Applications</h3>
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Applicant</th>
                    <th>Program</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recentPayments.map((p) => (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td>{p.student}</td>
                      <td>{p.amount}</td>
                      <td>
                        <strong>{p.status}</strong>
                      </td>
                      <td>
                        <div className="admin-action-group">
                          <button
                            className="btn-approve"
                            disabled={updatingId === p.fullId}
                            onClick={() =>
                              handleStatusChange(p.fullId, "Approved")
                            }
                          >
                            Approve
                          </button>
                          <button
                            className="btn-reject"
                            disabled={updatingId === p.fullId}
                            onClick={() =>
                              handleStatusChange(p.fullId, "Rejected")
                            }
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Logs Panel */}
        {(activeTab === "overview" || activeTab === "logs") && (
          <section className="admin-logs-card">
            <h3>Recent Inquiries & Activity Logs</h3>
            {data.logs.map((log, i) => (
              <div key={i} className="admin-log-item">
                [{log.time}] <strong>{log.level}</strong>: {log.message}
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
