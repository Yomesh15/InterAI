import React, { useEffect } from "react";
import "../css/features.css";
import AOS from "aos";
import "aos/dist/aos.css";

const Features = () => {
  const features = [
    { title: "AI Mock Interviews", desc: "Practice real interview questions powered by AI in a realistic environment.", icon: "🤖" },
    { title: "Instant Feedback", desc: "Get detailed feedback on your answers and improve quickly.", icon: "⚡" },
    { title: "Performance Tracking", desc: "Track your scores and progress over time with analytics.", icon: "📊" },
    { title: "Multiple Domains", desc: "Prepare for frontend, backend, and full-stack interviews.", icon: "💻" },
    { title: "Voice & Chat Mode", desc: "Answer using voice or text just like real interviews.", icon: "🎤" },
    { title: "Secure & Private", desc: "Your data and interview sessions are fully secure.", icon: "🔒" }
  ];

  useEffect(() => {
    AOS.init({ duration: 1000, easing: "ease-out", once: true });
  }, []);

  return (
    <section className="features">
      <h2 className="features-title" data-aos="fade-down">Why Choose InterAI?</h2>

      <div className="features-container">
        {features.map((item, index) => (
          <div
            className="feature-card"
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 150} // stagger
          >
            <div className="icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;