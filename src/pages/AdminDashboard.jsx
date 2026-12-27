import React, { useEffect, useState } from "react";

const API_BASE = "https://zetta-web.nfavournnanna" + ".workers.dev";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [data, setData] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token =
          localStorage.getItem("token") ||
          localStorage.getItem("zetta_admin_token") ||
          localStorage.getItem("authToken");

        if (!token) {
          setErrorMsg(
            "No login token found. Please log in with your admin account first.",
          );
          setLoading(false);
          return;
        }

        const res = await fetch(`${API_BASE}/api/admin/overview`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const json = await res.json();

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
  }, []);

  if (loading)
    return (
      <div style={{ padding: "6rem 2rem", textAlign: "center" }}>
        Loading Zetta Academy Admin...
      </div>
    );
  if (errorMsg || !data) {
    return (
      <div style={{ padding: "6rem 2rem", textAlign: "center" }}>
        <h3>Unable to load dashboard data</h3>
        <p style={{ color: "#dc2626", marginTop: "0.5rem" }}>{errorMsg}</p>
      </div>
    );
  }

  const isOnline = data.serverHealth.status === "Online";

  const whiteCardStyle = {
    background: "#ffffff",
    color: "#0f172a",
    borderRadius: "8px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "sans-serif",
        background: "#04498d",
        color: "#0f172a",
        paddingTop: "70px",
      }}
    >
      {/* Sidebar */}
      <aside
        style={{
          width: "240px",
          background: "#0f172a",
          color: "#ffffff",
          padding: "1.5rem",
        }}
      >
        <h2
          style={{
            marginBottom: "2rem",
            fontSize: "1.25rem",
            color: "#ffffff",
          }}
        >
          Zetta Academy
        </h2>
        {["overview", "students", "courses", "payments", "logs"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              display: "block",
              width: "100%",
              textAlign: "left",
              padding: "0.75rem 1rem",
              marginBottom: "0.5rem",
              background: activeTab === tab ? "#1e293b" : "transparent",
              color: "#ffffff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              textTransform: "capitalize",
            }}
          >
            {tab}
          </button>
        ))}
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: "2rem" }}>
        {/* Top Server Health Banner (UptimeRobot Live Data) */}
        <div
          style={{
            ...whiteCardStyle,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "1rem 1.5rem",
            marginBottom: "1.5rem",
          }}
        >
          <div>
            <strong>Backend Status: </strong>
            <span
              style={{
                color: isOnline ? "#16a34a" : "#dc2626",
                fontWeight: "bold",
              }}
            >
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
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          <div style={{ ...whiteCardStyle, padding: "1.5rem" }}>
            <div style={{ color: "#64748b", fontSize: "0.875rem" }}>
              Total Students
            </div>
            <div
              style={{
                fontSize: "1.75rem",
                fontWeight: "bold",
                color: "#0f172a",
              }}
            >
              {data.stats.totalStudents}
            </div>
          </div>
          <div style={{ ...whiteCardStyle, padding: "1.5rem" }}>
            <div style={{ color: "#64748b", fontSize: "0.875rem" }}>
              Applications
            </div>
            <div
              style={{
                fontSize: "1.75rem",
                fontWeight: "bold",
                color: "#0f172a",
              }}
            >
              {data.stats.activeCourses}
            </div>
          </div>
          <div style={{ ...whiteCardStyle, padding: "1.5rem" }}>
            <div style={{ color: "#64748b", fontSize: "0.875rem" }}>
              Inquiries
            </div>
            <div
              style={{
                fontSize: "1.75rem",
                fontWeight: "bold",
                color: "#0f172a",
              }}
            >
              {data.stats.monthlyRevenue}
            </div>
          </div>
        </div>

        {/* Dynamic Tab Panels */}
        {(activeTab === "overview" || activeTab === "students") && (
          <section
            style={{
              ...whiteCardStyle,
              padding: "1.5rem",
              marginBottom: "1.5rem",
            }}
          >
            <h3 style={{ color: "#0f172a", marginTop: 0 }}>
              Recent Registered Users
            </h3>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                marginTop: "1rem",
                color: "#0f172a",
              }}
            >
              <thead>
                <tr
                  style={{
                    textAlign: "left",
                    borderBottom: "1px solid #e2e8f0",
                    color: "#475569",
                  }}
                >
                  <th style={{ padding: "0.5rem" }}>Name</th>
                  <th style={{ padding: "0.5rem" }}>Email</th>
                  <th style={{ padding: "0.5rem" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {data.recentStudents.map((s) => (
                  <tr key={s.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                    <td style={{ padding: "0.5rem" }}>{s.name}</td>
                    <td style={{ padding: "0.5rem" }}>{s.course}</td>
                    <td style={{ padding: "0.5rem" }}>{s.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {(activeTab === "overview" ||
          activeTab === "payments" ||
          activeTab === "courses") && (
          <section
            style={{
              ...whiteCardStyle,
              padding: "1.5rem",
              marginBottom: "1.5rem",
            }}
          >
            <h3 style={{ color: "#0f172a", marginTop: 0 }}>
              Recent Applications
            </h3>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                marginTop: "1rem",
                color: "#0f172a",
              }}
            >
              <thead>
                <tr
                  style={{
                    textAlign: "left",
                    borderBottom: "1px solid #e2e8f0",
                    color: "#475569",
                  }}
                >
                  <th style={{ padding: "0.5rem" }}>ID</th>
                  <th style={{ padding: "0.5rem" }}>Applicant</th>
                  <th style={{ padding: "0.5rem" }}>Program</th>
                  <th style={{ padding: "0.5rem" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {data.recentPayments.map((p) => (
                  <tr key={p.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                    <td style={{ padding: "0.5rem" }}>{p.id}</td>
                    <td style={{ padding: "0.5rem" }}>{p.student}</td>
                    <td style={{ padding: "0.5rem" }}>{p.amount}</td>
                    <td style={{ padding: "0.5rem" }}>{p.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {(activeTab === "overview" || activeTab === "logs") && (
          <section
            style={{
              background: "#0f172a",
              color: "#e2e8f0",
              padding: "1.5rem",
              borderRadius: "8px",
            }}
          >
            <h3
              style={{
                color: "#ffffff",
                marginBottom: "0.75rem",
                marginTop: 0,
              }}
            >
              Recent Inquiries & Activity Logs
            </h3>
            {data.logs.map((log, i) => (
              <div
                key={i}
                style={{
                  fontFamily: "monospace",
                  fontSize: "0.875rem",
                  marginBottom: "0.35rem",
                  color: "#e2e8f0",
                }}
              >
                [{log.time}] <strong>{log.level}</strong>: {log.message}
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
