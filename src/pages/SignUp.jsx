import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./FormPages.css";

export default function SignUp() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  });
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
     const response = await fetch("https://zetta-web.nfavournnanna" + ".workers.dev/api/auth/signup", {

        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        setMessage(
          `Account created for ${formData.fullName}! Redirecting to your dashboard...`,
        );
        setTimeout(() => navigate("/dashboard"), 1200);
      } else {
        setError(data.message || "Could not create account.");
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
      <div className="form-card" style={{ maxWidth: "520px" }}>
        <h1 className="form-page-title">Create Student Account</h1>
        <p className="form-page-subtitle">
          Join Zetta Academy to track your course applications and access
          learning resources.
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
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="fullName"
              className="form-input"
              placeholder="e.g. John Doe"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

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
            <label className="form-label">Phone Number</label>
            <input
              type="tel"
              name="phone"
              className="form-input"
              placeholder="e.g. 0801 000 0000"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Create Password</label>
            <input
              type="password"
              name="password"
              className="form-input"
              placeholder="Minimum 6 characters"
              minLength={6}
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
              {loading ? "Creating Account..." : "Create Account"}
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
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#38bdf8", fontWeight: "600" }}>
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
}
