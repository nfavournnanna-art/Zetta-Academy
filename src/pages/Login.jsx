import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./FormPages.css";

const API_BASE = "https://zetta-web.nfavournnanna" + ".workers.dev";
const ADMIN_EMAIL = "nfavournnanna@gmail.com";

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Redirect automatically if already logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");
    if (token && savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        const isAdmin =
          parsedUser?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();
        navigate(isAdmin ? "/admin" : "/dashboard", { replace: true });
      } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        const isAdmin =
          data.user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();
        setMessage(
          isAdmin
            ? "Welcome Admin! Opening Admin Dashboard..."
            : "Welcome back! Redirecting to your dashboard...",
        );
        setTimeout(() => navigate(isAdmin ? "/admin" : "/dashboard"), 900);
      } else {
        setError(data.message || "Invalid email or password.");
      }
    } catch {
      setError(
        "Could not connect to server. Please check your internet connection.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page-wrapper">
      <div className="form-card" style={{ maxWidth: "480px" }}>
        <h1 className="form-page-title">Account Log In</h1>
        <p className="form-page-subtitle">
          Welcome back to Zetta Academy. Sign in to access your portal and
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
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="form-input"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                style={{ paddingRight: "64px" }}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "transparent",
                  border: "none",
                  color: "#38bdf8",
                  fontSize: "0.82rem",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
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
