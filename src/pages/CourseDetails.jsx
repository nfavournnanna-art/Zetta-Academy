import React from "react";
import { useParams, Link } from "react-router-dom";
import "./CourseDetails.css"

// import React from "react";
// import { useParams, Link } from "react-router-dom";

// Course data matching your MyNav.jsx links
const coursesData = {
  "digital-marketing": {
    title: "Digital Marketing",
    duration: "8 Weeks",
    fee: "₦120,000",
    description:
      "Master SEO, social media advertising, content strategy, and email marketing to grow modern brands.",
    topics: [
      "Social Media Ads (Meta & TikTok)",
      "Search Engine Marketing",
      "Content Creation & Analytics",
      "Email Funnels",
    ],
  },
  "product-design": {
    title: "Product Design (UI/UX)",
    duration: "10 Weeks",
    fee: "₦150,000",
    description:
      "Learn user research, wireframing, prototyping, and visual design using Figma.",
    topics: [
      "User Research & Personas",
      "Wireframing & User Flows",
      "Figma Prototyping",
      "Design Systems",
    ],
  },
  "cyber-security": {
    title: "Cyber Security + Ethical Hacking",
    duration: "12 Weeks",
    fee: "₦220,000",
    description:
      "Protect networks, uncover vulnerabilities, and master penetration testing techniques.",
    topics: [
      "Network Security Fundamentals",
      "Ethical Hacking & Pentesting",
      "Cryptography",
      "Incident Response",
    ],
  },
  frontend: {
    title: "Front End Web Development",
    duration: "12 Weeks",
    fee: "₦180,000",
    description:
      "Build fast, responsive websites and web apps using HTML, CSS, JavaScript, and React.",
    topics: [
      "HTML5 & Modern CSS",
      "JavaScript (ES6+)",
      "React & State Management",
      "API Integration",
    ],
  },
  fullstack: {
    title: "Full Stack Software Development",
    duration: "24 Weeks",
    fee: "₦350,000",
    description:
      "Become a complete developer capable of building both client interfaces and server databases.",
    topics: [
      "React Front End",
      "Node.js & Express",
      "Database Design (MongoDB/SQL)",
      "Cloud Deployment",
    ],
  },
  backend: {
    title: "Back End Web Development",
    duration: "12 Weeks",
    fee: "₦180,000",
    description:
      "Design secure APIs, manage databases, and power server-side logic.",
    topics: [
      "Node.js & Express",
      "RESTful APIs",
      "Authentication & Security",
      "Database Architecture",
    ],
  },
  "project-management": {
    title: "Project Management",
    duration: "8 Weeks",
    fee: "₦130,000",
    description:
      "Lead tech teams effectively using Agile, Scrum, and modern project tracking tools.",
    topics: [
      "Agile & Scrum Frameworks",
      "Sprint Planning",
      "Risk Management",
      "Jira & Trello Mastery",
    ],
  },
  "product-management": {
    title: "Product Management",
    duration: "8 Weeks",
    fee: "₦140,000",
    description:
      "Take software products from initial idea to market launch and user growth.",
    topics: [
      "Product Roadmapping",
      "Market Validation",
      "Working with Engineers & Designers",
      "Product Metrics",
    ],
  },
};


// ... (keep your existing coursesData object right here) ...

export default function CourseDetails() {
  const { courseId } = useParams();
  const course = coursesData[courseId];

  if (!course) {
    return (
      <div className="course-page">
        <div className="course-card" style={{ textAlign: "center" }}>
          <h2 className="course-title">Course Not Found</h2>
          <p className="course-description">
            We couldn't find the course you were looking for.
          </p>
          <Link to="/" className="apply-course-btn">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="course-page">
      <div className="course-card">
        <h1 className="course-title">{course.title}</h1>
        <p className="course-description">{course.description}</p>

        <div className="course-meta">
          <span className="meta-badge">Duration: {course.duration}</span>
          <span className="meta-badge">Tuition Fee: {course.fee}</span>
        </div>

        <h3 className="curriculum-heading">What You Will Learn</h3>
        <ul className="curriculum-list">
          {course.topics.map((topic, index) => (
            <li key={index}>{topic}</li>
          ))}
        </ul>

        <div className="course-actions">
          <Link to="/apply" className="apply-course-btn">
            Apply for {course.title}
          </Link>
          <Link to="/" className="back-home-link">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
