import React from "react";
import { Link } from "react-router-dom";
import "./AcademyPages.css";

export default function PrivacyPolicy() {
  return (
    <div className="za-page">
      <section className="za-hero">
        {/* <span className="za-badge">Legal Documentation</span> */}
        <h1>Privacy Policy</h1>
        <p>Effective Date: December 2026</p>
      </section>

      <div className="za-legal-wrapper">
        <div className="za-legal-card">
          <p>
            <strong>Zetta Academy</strong> ("we," "our," or "us") processes
            personal data in accordance with the{" "}
            <strong>Nigeria Data Protection Act (NDPA)</strong> and
            international best practices. This policy explains how we handle
            information collected through our website, bootcamps, and coaching
            services.
          </p>

          <h2>1. Information We Collect</h2>
          <ul>
            <li>
              <strong>Identity & Contact Data:</strong> Full name, email
              address, phone/WhatsApp number, and location submitted during
              enrollment or inquiries.
            </li>
            <li>
              <strong>Academic & Career Data:</strong> Skill level, portfolio
              links, and learning preferences used to match you with appropriate
              tracks or mentors.
            </li>
            <li>
              <strong>Billing Records:</strong> Payment confirmation references
              handled via PCI-DSS compliant payment gateways (we never store
              full debit/credit card details).
            </li>
          </ul>

          <h2>2. Purpose of Processing</h2>
          <p>
            We process your data strictly to administer training cohorts,
            schedule 1-on-1 coaching, verify certificate issuance, and provide
            student support.
          </p>

          <h2>3. Your Data Rights</h2>
          <p>
            You have the right to request access to, rectification of, or
            erasure of your personal data, or to withdraw consent for marketing
            communications at any time by contacting{" "}
            <strong>support@zettaacademy.com</strong> or visiting our{" "}
            <Link to="/contact">Contact page</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
