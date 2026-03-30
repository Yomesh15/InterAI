import React, { useEffect } from "react";
import "../css/about.css";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-out",
      once: true, // animate once
      mirror: false
    });
  }, []);

  const highlights = [
    "✅ AI Mock Interviews",
    "✅ Resume Analysis",
    "✅ Skill Tracking",
    "✅ Voice-Based Interviews"
  ];

  return (
    <div className="about-page">
      <div className="about-container">

        {/* Left Section */}
        <div className="about-text" data-aos="fade-right">
          <h1 data-aos="fade-down" data-aos-delay="100">About InterAI</h1>

          <p data-aos="fade-up" data-aos-delay="200">
            InterAI is an AI-powered platform designed to help students and
            developers prepare for interviews with confidence. Our system
            simulates real interview environments and provides smart feedback.
          </p>

          <p data-aos="fade-up" data-aos-delay="300">
            Whether you're preparing for technical roles or improving soft
            skills, InterAI helps you track your progress and grow faster.
          </p>

          <div className="about-highlights">
            {highlights.map((item, index) => (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-delay={400 + index * 100} // stagger highlights
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Right Section */}
        <div className="about-image" data-aos="fade-left" data-aos-delay="200">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
            alt="AI Illustration"
          />
        </div>

      </div>
    </div>
  );
};

export default About;