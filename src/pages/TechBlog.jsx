import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./FormPages.css";

const blogPosts = [
  {
    id: 1,
    category: "Web Development",
    date: "5 min read",
    title: "How to Land Your First Junior React Developer Role in 2026",
    excerpt:
      "Discover the exact portfolio projects, GitHub habits, and interview skills hiring managers look for.",
    fullText:
      "Building real-world projects that solve everyday problems is the fastest way to stand out as a junior developer. Focus on clean responsive layouts, API integration, and deploying your work live on GitHub Pages or Vercel so recruiters can test your apps immediately.",
  },
  {
    id: 2,
    category: "Cyber Security",
    date: "4 min read",
    title: "Why Ethical Hacking Skills Are in High Demand Across Fintech",
    excerpt:
      "As digital banking grows rapidly across Nigeria, companies need security analysts to protect user data.",
    fullText:
      "Fintech platforms handle millions of daily transactions, making penetration testing and network security essential. Learning vulnerability assessment and secure coding practices opens doors to high-paying security roles.",
  },
  {
    id: 3,
    category: "UI/UX Design",
    date: "6 min read",
    title: "UI vs. UX Design: Which Path Should You Start With?",
    excerpt:
      "Understand the difference between user research, wireframing, and crafting modern visual interfaces.",
    fullText:
      "UX design focuses on how a product works and feels for the user, while UI design focuses on visual polish, typography, and color systems. At Zetta Academy, our Product Design track teaches you both from scratch using Figma.",
  },
];

export default function TechBlog() {
  const [selectedPost, setSelectedPost] = useState(null);

  return (
    <div className="form-page-wrapper">
      <div className="form-card" style={{ maxWidth: "950px" }}>
        <h1 className="form-page-title">Zetta Tech Blog</h1>
        <p className="form-page-subtitle">
          Career guides, coding tips, and industry insights from Zetta Academy
          instructors.
        </p>

        {selectedPost ? (
          <div className="info-card" style={{ marginBottom: "24px" }}>
            <span className="card-tag">
              {selectedPost.category} • {selectedPost.date}
            </span>
            <h2 style={{ fontSize: "1.6rem", marginBottom: "14px" }}>
              {selectedPost.title}
            </h2>
            <p style={{ fontSize: "1.05rem", color: "#e2e8f0" }}>
              {selectedPost.fullText}
            </p>
            <div className="form-actions">
              <button
                onClick={() => setSelectedPost(null)}
                className="submit-btn"
              >
                ← Back to All Articles
              </button>
            </div>
          </div>
        ) : (
          <div className="content-grid">
            {blogPosts.map((post) => (
              <div key={post.id} className="info-card">
                <div>
                  <span className="card-tag">
                    {post.category} • {post.date}
                  </span>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                </div>
                <button
                  onClick={() => setSelectedPost(post)}
                  className="submit-btn"
                >
                  Read Article
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="form-actions">
          <Link to="/" className="back-link">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
