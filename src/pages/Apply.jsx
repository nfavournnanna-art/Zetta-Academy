import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "./FormPages.css";

const API_BASE = "https://zetta-web.nfavournnanna" + ".workers.dev";

export default function Apply() {
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    course: searchParams.get("course") || "Front End Web Development",
    schedule: "Weekday Cohort",
  });

  // Pre-fill name and email if the student is already logged in
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        setFormData((prev) => ({
          ...prev,
          fullName: parsed.fullName || "",
          email: parsed.email || "",
        }));
      } catch {
        localStorage.removeItem("user");
      }
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE}/api/apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          program: formData.course,
          schedule: formData.schedule,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
      } else {
        setError(
          data.message || "Something went wrong submitting your application.",
        );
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
    <div className="course-page">
      <div className="course-card">
        <h1 className="course-title">Apply to Zetta Academy</h1>
        <p className="course-description">
          Fill out the application form below to reserve your spot in our
          upcoming tech cohort.
        </p>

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

        {submitted ? (
          <div className="success-message">
            <strong>Application Received, {formData.fullName}!</strong>
            <p style={{ marginTop: "8px" }}>
              Thank you for applying for <strong>{formData.course}</strong> (
              {formData.schedule}). Our admissions team will reach out to{" "}
              <strong>{formData.phone}</strong> or{" "}
              <strong>{formData.email}</strong> within 24 hours with next steps.
            </p>
            <div
              style={{
                marginTop: "20px",
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
              }}
            >
              <Link to="/dashboard" className="apply-course-btn">
                View in Dashboard
              </Link>
              <Link to="/" className="back-home-link">
                Return to Home
              </Link>
            </div>
          </div>
        ) : (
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
              <label className="form-label">
                Phone Number (WhatsApp Preferred)
              </label>
              <input
                type="tel"
                name="phone"
                className="form-input"
                placeholder="e.g. 0800 000 0000"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Select Course</label>
              <select
                name="course"
                className="form-select"
                value={formData.course}
                onChange={handleChange}
              >
                <option value="Digital Marketing">Digital Marketing</option>
                <option value="Product Design (UI/UX)">
                  Product Design (UI/UX)
                </option>
                <option value="Cyber Security + Ethical Hacking">
                  Cyber Security + Ethical Hacking
                </option>
                <option value="Front End Web Development">
                  Front End Web Development
                </option>
                <option value="Full Stack Software Development">
                  Full Stack Software Development
                </option>
                <option value="Back End Web Development">
                  Back End Web Development
                </option>
                <option value="Project Management">Project Management</option>
                <option value="Product Management">Product Management</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Preferred Schedule</label>
              <select
                name="schedule"
                className="form-select"
                value={formData.schedule}
                onChange={handleChange}
              >
                <option value="Weekday Cohort">
                  Weekday Cohort (Mon - Thu)
                </option>
                <option value="Weekend Cohort">
                  Weekend Cohort (Fri - Sat)
                </option>
                <option value="Online Live Classes">Online Live Classes</option>
              </select>
            </div>

            <div className="course-actions">
              <button
                type="submit"
                className="apply-course-btn"
                style={{ border: "none", cursor: "pointer" }}
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit Application"}
              </button>
              <Link to="/" className="back-home-link">
                ← Back to Home
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
