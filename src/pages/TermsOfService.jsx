import React from "react";
import { Link } from "react-router-dom";
import "./AcademyPages.css";

export default function TermsOfService() {
  return (
    <div className="za-page">
      <section className="za-hero">
        {/* <span className="za-badge">Legal Documentation</span> */}
        <h1>Terms of Service</h1>
        <p>Effective Date: December 2026</p>
      </section>

      <div className="za-legal-wrapper">
        <div className="za-legal-card">
          <p>
            By enrolling in a program, booking coaching, or using the{" "}
            <strong>Zetta Academy</strong> platform, you agree to the terms
            below.
          </p>

          <h2>1. Enrollment & Tuition Installments</h2>
          <p>
            Seat reservation requires full payment or the first installment
            prior to cohort orientation. Second installments are due at the
            midpoint of the bootcamp schedule unless otherwise agreed in
            writing.
          </p>

          <h2>2. Refunds, Deferrals & Rescheduling</h2>
          <ul>
            <li>
              <strong>Bootcamps:</strong> Full refunds are available up to{" "}
              <strong>7 days before</strong> the cohort start date. Within the
              first 7 days of classes, students may request a one-time deferral
              to the next cohort.
            </li>
            <li>
              <strong>1-on-1 Coaching:</strong> Individual sessions may be
              rescheduled free of charge with at least{" "}
              <strong>24 hours' notice</strong>.
            </li>
          </ul>

          <h2>3. Intellectual Property</h2>
          <p>
            Curriculum guides, recorded workshops, and proprietary templates
            belong to Zetta Academy and may not be redistributed or resold.
            Students retain 100% ownership of the code, designs, and capstone
            projects they create.
          </p>

          <h2>4. Contact & Governing Law</h2>
          <p>
            These terms are governed by the laws of the Federal Republic of
            Nigeria. For billing or legal inquiries, contact{" "}
            <strong>support@zettaacademy.com</strong> or reach out through our{" "}
            <Link to="/contact">Contact page</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
