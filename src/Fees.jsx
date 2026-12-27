import React from "react";
import "./Fees.css";
import { useNavigate } from "react-router-dom";

function Fees() {
  const navigate = useNavigate();

  const plans = [
    {
      badge: "Starter Track",
      title: "Frontend & Creative Track",
      price: "₦150,000",
      duration: "8 Weeks • Hybrid / Online",
      description:
        "Ideal for beginners starting with modern web interfaces and UI/UX foundations.",
      features: [
        "HTML5, CSS3 & Modern JavaScript",
        "React.js & Responsive UI Design",
        "3 Real-World Portfolio Projects",
        "Weekly Live Mentorship Sessions",
        "Certificate of Completion",
      ],
      cta: "Enroll Now",
      targetRoute: `/apply?course=${encodeURIComponent("Front End Web Development")}`,
      featured: false,
    },
    {
      badge: "Most Popular",
      title: "Full-Stack Engineering",
      price: "₦250,000",
      duration: "16 Weeks • Intensive",
      description:
        "Complete end-to-end software development training to become job-ready.",
      features: [
        "Frontend (React) + Backend (Node.js / Python)",
        "Database Design (MongoDB & SQL)",
        "Git, GitHub & Cloud Deployment",
        "1-on-1 Code Reviews & Career Prep",
        "Capstone Team Project & Internship Support",
      ],
      cta: "Apply for Cohort",
      targetRoute: `/apply?course=${encodeURIComponent("Full Stack Software Development")}`,
      featured: true,
    },
    {
      badge: "Flexible Plan",
      title: "1-on-1 Private Mentorship",
      price: "₦150,000",
      duration: "Per Month • Custom Schedule",
      description:
        "Personalized coaching tailored to your exact learning pace or tech stack.",
      features: [
        "Custom Curriculum (Python, Java, C#, Rust, Data)",
        "2 Live Private Sessions Every Week",
        "Direct Project Debugging & Code Audits",
        "Technical Interview & CV Review",
        "Flexible Weekday or Weekend Hours",
      ],
      cta: "Book Mentorship",
      targetRoute: "/coaching",
      featured: false,
    },
  ];

  return (
    <section id="fees" className="fees-section">
      <div className="fees-header">
        <h2 className="fees-title">Flexible Training Plans & Fees</h2>
        <p className="fees-subtitle">
          Invest in practical, career-focused skills with flexible installment
          options available for all cohorts.
        </p>
      </div>

      <div className="fees-grid">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`fee-card ${plan.featured ? "fee-card-featured" : ""}`}
          >
            <span className="fee-badge">{plan.badge}</span>
            <h3 className="fee-plan-title">{plan.title}</h3>

            <div className="fee-price-wrapper">
              <span className="fee-price">{plan.price}</span>
              <span className="fee-duration">{plan.duration}</span>
            </div>

            <p className="fee-description">{plan.description}</p>

            <ul className="fee-features">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="fee-feature-item">
                  <span className="fee-check">✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className={`fee-button ${
                plan.featured ? "fee-button-featured" : ""
              }`}
              onClick={() => navigate(plan.targetRoute)}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>

      <p className="fees-note">
        Need an installment plan or custom group training?{" "}
        <button
          type="button"
          className="fees-link-btn"
          onClick={() => navigate("/contact")}
        >
          Contact our admissions team
        </button>
        .
      </p>
    </section>
  );
}

export default Fees;
