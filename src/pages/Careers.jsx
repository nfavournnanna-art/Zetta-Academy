import React from "react";
import { Link } from "react-router-dom";
import "./FormPages.css";

const openRoles = [
  {
    id: 1,
    type: "Part-Time / Hybrid",
    title: "Frontend Web Development Instructor",
    location: "Benin City / Remote",
    summary:
      "Mentor aspiring developers in HTML, CSS, JavaScript, and React through hands-on weekend and weekday cohorts.",
  },
  {
    id: 2,
    type: "Contract / Hybrid",
    title: "Product Design (UI/UX) Mentor",
    location: "Benin City / Remote",
    summary:
      "Guide students from user research and wireframing to interactive Figma prototypes and portfolio projects.",
  },
  {
    id: 3,
    type: "Full-Time",
    title: "Digital Marketing & Growth Specialist",
    location: "Benin City, Edo State",
    summary:
      "Lead Zetta Academy's online campaigns, SEO strategy, and student enrollment funnels.",
  },
];

export default function Careers() {
  return (
    <div className="form-page-wrapper">
      <div className="form-card" style={{ maxWidth: "950px" }}>
        <h1 className="form-page-title">Careers at Zetta Academy</h1>
        <p className="form-page-subtitle">
          Join our mission to train and launch the next generation of
          world-class tech talent across Nigeria.
        </p>

        <div className="content-grid">
          {openRoles.map((role) => (
            <div key={role.id} className="info-card">
              <div>
                <span className="card-tag">
                  {role.type} • {role.location}
                </span>
                <h3>{role.title}</h3>
                <p>{role.summary}</p>
              </div>
              <Link
                to="/contact"
                className="submit-btn"
                style={{ textAlign: "center" }}
              >
                Apply for Role
              </Link>
            </div>
          ))}
        </div>

        <div className="form-actions">
          <Link to="/" className="back-link">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
