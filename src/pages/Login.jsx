import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./FormPages.css";

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
   const response = await fetch("https://zetta-web.nfavournnanna" + ".workers.dev/api/auth/login", {

        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

          if (data.success) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        const isAdmin = data.user?.email?.toLowerCase() === "your-actual-email@gmail.com";
        setMessage(isAdmin ? "Welcome Admin! Opening Admin Dashboard..." : "Welcome back! Redirecting to your dashboard...");
        setTimeout(() => navigate(isAdmin ? "/admin" : "/dashboard"), 1000);
      }


        setMessage("Welcome back! Redirecting to your dashboard...");
        setTimeout(() => navigate("/dashboard"), 1000);
      } else {
        setError(data.message || "Invalid email or password.");
      }
    } catch (err) {
      setError(
        "Could not connect to server. Make sure your backend is running.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page-wrapper">
      <div className="form-card" style={{ maxWidth: "480px" }}>
        <h1 className="form-page-title">Student Log In</h1>
        <p className="form-page-subtitle">
          Welcome back to Zetta Academy. Sign in to access your classes and
          materials.
        </p>

        {message && <div className="alert-success">{message}</div>}
        {error && (
          <div
            style={{
              backgroundColor: "rgba(239, 68, 68, 0.15)",
              border: "1px solid #ef4444",
              color: "#fca5a5",
              padding: "12px",
              borderRadius: "8px",
              marginBottom: "16px",
              fontSize: "0.9rem",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              className="form-input"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-input"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div
            className="form-actions"
            style={{ flexDirection: "column", alignItems: "stretch" }}
          >
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Logging in..." : "Log In"}
            </button>
          </div>
        </form>

        <p
          style={{
            marginTop: "24px",
            textAlign: "center",
            color: "#94a3b8",
            fontSize: "0.95rem",
          }}
        >
          Don't have an account yet?{" "}
          <Link to="/signup" style={{ color: "#38bdf8", fontWeight: "600" }}>
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
