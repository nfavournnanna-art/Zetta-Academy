import { useState } from "react";
import ScrollToTop from "./component/ScrollToTop.jsx";
import "./index.css";
import { Routes, Route } from "react-router-dom";
import CourseDetails from "./pages/CourseDetails.jsx"; // Add this import at the top
import MyNav from "./MyNav.jsx";
import SignUpForm from "./component/SignUpForm.jsx";
import MyHero from "./MyHero.jsx";
import WhyChooseUs from "./WhyChooseUs.jsx";
import OurServices from "./OurServices.jsx";
import Testimonials from "./Testimonials.jsx";
import FAQ from "./FAQ.jsx";
import Fees from "./Fees.jsx";
import Footer from "./Footer.jsx";
import Apply from "./pages/Apply.jsx";
import Contact from "./pages/Contact.jsx";
import Careers from "./pages/Careers.jsx";
import TechBlog from "./pages/TechBlog.jsx";



function HomePage() {
  return (
    <>
      <MyHero />
      <WhyChooseUs />
      <OurServices />
      <Testimonials />
      <FAQ />
      <Fees />
    </>
  );
}

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <MyNav />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignUpForm />} />
        <Route path="/login" element={<SignUpForm />} />
        <Route path="/services" element={<OurServices />} />
        <Route path="/about" element={<WhyChooseUs />} />
        <Route path="/courses/:courseId" element={<CourseDetails />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/blog" element={<TechBlog />} />

        <Route
          path="*"
          element={
            <div style={{ textAlign: "center", padding: "120px 20px" }}>
              <h2>Page Coming Soon!</h2>
              <p>We are currently building this section of Zetta Academy.</p>
            </div>
          }
        />
      </Routes>

      <Footer />
    </>
  );
}
