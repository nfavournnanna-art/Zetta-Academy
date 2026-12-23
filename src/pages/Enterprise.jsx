import React from "react";
import { Link } from "react-router-dom";
import "./AcademyPages.css";

const solutions = [
  {
    title: "Custom Team Upskilling",
    description:
      "Tailored technical training workshops in React, cloud infrastructure, cybersecurity, and AI workflows built around your stack.",
    points: [
      "Pre-training skill gap assessment",
      "Custom curriculum & internal labs",
      "Flexible live or self-paced delivery",
    ],
  },
  {
    title: "Junior Talent Pipelines",
    description:
      "Hire vetted Zetta Academy graduates trained specifically on your organization's engineering standards.",
    points: [
      "Zero recruiting agency fees",
      "90-day post-hire mentor support",
      "Pre-screened portfolio & code assessments",
    ],
  },
  {
    title: "Digital Transformation & Advisory",
    description:
      "Partner with Zetta Academy instructors to modernize legacy workflows, SEO strategy, and cloud deployments.",
    points: [
      "Architecture & security audits",
      "Dedicated technical lead",
      "Measurable team velocity KPIs",
    ],
  },
];

export default function Enterprise() {
  return (
    <div className="za-page">
      <section className="za-hero">
        {/* <span className="za-badge">For Organizations & Teams</span> */}
        <h1>Enterprise Solutions & Corporate Training</h1>
        <p>
          Upskill your engineering workforce and build reliable talent pipelines
          with customized training from Zetta Academy.
        </p>
        <Link to="/contact" className="za-btn-primary">
          Request a Custom Proposal
        </Link>
      </section>

      <div className="za-container">
        <h2 className="za-section-title">How We Partner With Companies</h2>
        <p className="za-section-subtitle">
          Practical, hands-on programs built for startups, agencies, and
          enterprise teams.
        </p>

        <div className="za-grid">
          {solutions.map((item) => (
            <div key={item.title} className="za-card">
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul className="za-list">
                  {item.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
              <Link
                to="/contact"
                className="za-btn-outline"
                style={{ textAlign: "center" }}
              >
                Talk to Our Team
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
