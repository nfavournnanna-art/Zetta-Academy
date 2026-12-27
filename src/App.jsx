import React, { useState, Suspense, lazy } from "react";
import ScrollToTop from "./component/ScrollToTop.jsx";
import "./index.css";
import { Routes, Route } from "react-router-dom";
import MyNav from "./MyNav.jsx";
import CourseDetails from "./pages/CourseDetails.jsx";
import MyHero from "./MyHero.jsx";
import WhyChooseUs from "./WhyChooseUs.jsx";
import OurServices from "./OurServices.jsx";
import ServicePage from "./pages/ServicePage.jsx";
import Testimonials from "./Testimonials.jsx";
import FAQ from "./FAQ.jsx";
import Fees from "./Fees.jsx";
import Footer from "./Footer.jsx";
import Apply from "./pages/Apply.jsx";
import Contact from "./pages/Contact.jsx";
import Careers from "./pages/Careers.jsx";
import TechBlog from "./pages/TechBlog.jsx";
import Login from "./pages/Login.jsx";
import SignUp from "./pages/SignUp.jsx";
import WhatsAppButton from "./component/WhatsAppButton.jsx";
import Register from "./Register";
import Bootcamps from "./pages/Bootcamps";
import Enterprise from "./pages/Enterprise";
import Coaching from "./pages/Coaching";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import Dashboard from "./pages/Dashboard.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";



function HomePage() {
  const [showRegister, setShowRegister] = useState(false);

  if (showRegister) {
    return <Register onBack={() => setShowRegister(false)} />;
  }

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
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<OurServices />} />
        <Route path="/services/:serviceId" element={<ServicePage />} />
        <Route path="/about" element={<WhyChooseUs />} />
        <Route path="/courses/:courseId" element={<CourseDetails />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/blog" element={<TechBlog />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/bootcamps" element={<Bootcamps />} />
        <Route path="/enterprise" element={<Enterprise />} />
        <Route path="/coaching" element={<Coaching />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />

        {/* <Route
          path="/admin"
          element={
            <Suspense fallback={<div style={{ padding: "120px 20px", textAlign: "center" }}>Loading Admin Dashboard...</div>}>
              <AdminDashboard />
            </Suspense>
          }
        /> */}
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

      <WhatsAppButton />
      <Footer />
    </>
  );
}
