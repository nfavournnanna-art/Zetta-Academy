import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./MyNav.css";

const ADMIN_EMAIL = "nfavournnanna@gmail.com";

function MyNav() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  // Sync navbar auth links whenever the route changes
  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (token && savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch {
        setCurrentUser(null);
      }
    } else {
      setCurrentUser(null);
    }
  }, [location.pathname]);

  const isAdmin =
    currentUser?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  return (
    <div>
      <nav className="sticky-nav">
        <Link
          to="/"
          className="logo-box"
          onClick={closeMenu}
          style={{ textDecoration: "none" }}
        >
          <span className="logo-main">ZETTA</span>
          <span className="logo-sub">ACADEMY</span>
        </Link>

        {/* Hamburger Menu Icon */}
        <div
          className={`hamburger-menu ${isMenuOpen ? "open" : ""}`}
          onClick={toggleMenu}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>

        <ul className={`nav-links ${isMenuOpen ? "active" : ""}`}>
          <li>
            <Link to="/" onClick={closeMenu}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/contact" onClick={closeMenu}>
              Contact
            </Link>
          </li>
          <li>
            <Link to="/careers" onClick={closeMenu}>
              Careers
            </Link>
          </li>
          <li>
            <Link to="/blog" onClick={closeMenu}>
              Tech blog
            </Link>
          </li>

          <li className="dropdown-container">
            <Link
              to="/services"
              className="dropdown-triggers"
              onClick={closeMenu}
            >
              Services/courses
            </Link>
            <ul className="dropdown-menu">
              <li>
                <Link to="/services/web-design" onClick={closeMenu}>
                  Web Design
                </Link>
              </li>
              <li>
                <Link to="/services/seo" onClick={closeMenu}>
                  SEO Optimization
                </Link>
              </li>
              <li>
                <Link to="/services/cloud-hosting" onClick={closeMenu}>
                  Cloud Hosting
                </Link>
              </li>
              <li>
                <span
                  style={{
                    display: "block",
                    fontSize: "20px",
                    fontWeight: "700",
                    padding: "6px 15px",
                    color: "#2563eb",
                  }}
                >
                  Courses
                </span>
              </li>
              <li>
                <Link to="/courses/digital-marketing" onClick={closeMenu}>
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link to="/courses/product-design" onClick={closeMenu}>
                  Product design
                </Link>
              </li>
              <li>
                <Link to="/courses/cyber-security" onClick={closeMenu}>
                  Cyber security + Ethical Hacking
                </Link>
              </li>
              <li>
                <Link to="/courses/frontend" onClick={closeMenu}>
                  Front end web development
                </Link>
              </li>
              <li>
                <Link to="/courses/fullstack" onClick={closeMenu}>
                  Full stack software development
                </Link>
              </li>
              <li>
                <Link to="/courses/backend" onClick={closeMenu}>
                  Back end web development
                </Link>
              </li>
              <li>
                <Link to="/courses/project-management" onClick={closeMenu}>
                  Project management
                </Link>
              </li>
              <li>
                <Link to="/courses/product-management" onClick={closeMenu}>
                  Product management
                </Link>
              </li>
            </ul>
          </li>

          <li>
            <Link to="/about" onClick={closeMenu}>
              About
            </Link>
          </li>

          {currentUser ? (
            <li>
              <Link to={isAdmin ? "/admin" : "/dashboard"} onClick={closeMenu}>
                {isAdmin ? "Admin Panel" : "My Dashboard"}
              </Link>
            </li>
          ) : (
            <>
              <li>
                <Link to="/signup" onClick={closeMenu}>
                  Sign Up
                </Link>
              </li>
              <li>
                <Link to="/login" onClick={closeMenu}>
                  Log In
                </Link>
              </li>
            </>
          )}

          <li className="apply-btn">
            <Link to="/apply" onClick={closeMenu}>
              Apply
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default MyNav;
