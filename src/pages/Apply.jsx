import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./FormPages.css";

export default function Apply() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    course: "Front End Web Development",
    schedule: "Weekday Cohort",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="course-page">
      <div className="course-card">
        <h1 className="course-title">Apply to Zetta Academy</h1>
        <p className="course-description">
          Fill out the application form below to reserve your spot in our
          upcoming tech cohort.
        </p>

        {submitted ? (
          <div className="success-message">
            <strong>Application Received, {formData.fullName}!</strong>
            <p style={{ marginTop: "8px" }}>
              Thank you for applying for <strong>{formData.course}</strong> (
              {formData.schedule}). Our admissions team will reach out to{" "}
              <strong>{formData.phone}</strong> or{" "}
              <strong>{formData.email}</strong> within 24 hours with next steps.
            </p>
            <div style={{ marginTop: "20px" }}>
              <Link to="/" className="apply-course-btn">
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
                placeholder="e.g. Chinedu Okafor"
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
                placeholder="e.g. 0801 234 5678"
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
              >
                Submit Application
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
