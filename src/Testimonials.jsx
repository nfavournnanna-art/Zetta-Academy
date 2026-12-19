import React from "react";
import image1 from "./assets/image1.avif";
import image3 from "./assets/image3.avif";
import img2 from "./assets/img2.jpg";

function Testimonials() {
  const starColors = [
    "#fab67e",
    "#e09146",
    "#c95c03",
    "rgb(206, 94, 20)",
    "rgb(211, 49, 0)",
  ];

  const reviews = [
    {
      avatar: image1,
      name: "Sarah Jerkins",
      title: "Cyber Security",
      description:
        "Zetta Academy gave me the practical labs and mentorship I needed to transition confidently into cybersecurity.",
    },
    {
      avatar: image3,
      name: "Jerry Hopper",
      title: "Software Engineer",
      description:
        "Building real full-stack projects with weekly code reviews helped me land my first software engineering role.",
    },
    {
      avatar: img2,
      name: "Maholm Alex",
      title: "Data Analyst",
      description:
        "The hands-on training in Python and data visualization made complex concepts easy to apply on real datasets.",
    },
  ];

  return (
    <section id="testimonials" className="testimonial-section">
      <div className="testimonial-header">
        <h2 className="testimonial-header-title">What our past students say</h2>
        <p className="testimonials-header-subtitle">
          Reviews of our past students and their view about us
        </p>
      </div>

      {/* Auto-Scrolling Testimonial Marquee */}
      <div className="testimonial-marquee">
        <div className="testimonial-track">
          {[...reviews, ...reviews].map((item, index) => (
            <div className="testimonial-card" key={`${item.name}-${index}`}>
              <div className="testimonial-profile">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="testimonial-avatar"
                />
                <div>
                  <h3 className="testimonial-card-name">{item.name}</h3>
                  <h4 className="testimonial-card-title">{item.title}</h4>
                </div>
              </div>

              <p className="testimonial-card-desc">"{item.description}"</p>

              <div
                className="testimonial-card-rating"
                aria-label="5 colored stars"
              >
                <span className="rating-label">Rating: </span>
                {starColors.map((color, starIdx) => (
                  <span
                    key={starIdx}
                    style={{
                      color: color,
                      fontSize: "20px",
                      marginRight: "3px",
                    }}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
