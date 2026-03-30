import React, { useEffect } from "react";
import "../css/services.css";
import AOS from "aos";
import "aos/dist/aos.css";

const services = [
  { title: "AI Mock Interviews", desc: "Practice real-time interviews with AI and get instant feedback on your performance.", icon: "🤖" },
  { title: "Resume Analysis", desc: "Upload your resume and get smart suggestions to improve your chances.", icon: "📄" },
  { title: "Skill Assessment", desc: "Test your technical and soft skills with adaptive AI-based tests.", icon: "📊" },
  { title: "Job Preparation", desc: "Get curated questions and preparation roadmap based on your role.", icon: "🎯" },
  { title: "Performance Tracking", desc: "Track your progress and improve continuously with insights.", icon: "📈" },
  { title: "Voice-Based Interview", desc: "Experience real interview environment using voice interaction.", icon: "🎤" },
];

const Services = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, easing: "ease-out", once: true });
  }, []);

  return (
    <div className="services-page">
      <h1 className="services-title" data-aos="fade-down">Our Services</h1>
      <p className="services-subtitle" data-aos="fade-up" data-aos-delay="100">
        Empower your career with AI-driven interview preparation
      </p>

      <div className="services-container">
        {services.map((service, index) => (
          <div
            className="service-card"
            key={index}
            data-aos="fade-up"
            data-aos-delay={150 * index} // stagger animation
          >
            <div className="icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;