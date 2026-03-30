import React, { useEffect } from "react";
import "../css/learnmore.css";
import AOS from "aos";
import "aos/dist/aos.css";

const LearnMore = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-out",
      once: true,
      mirror: false,
    });
  }, []);

  return (
    <div className="learnmore">

      {/* HERO */}
      <section className="lm-hero" data-aos="fade-down">
        <h1>Learn More About InterAI</h1>
        <p>Your intelligent AI assistant for productivity, automation, and innovation.</p>
      </section>

      {/* ABOUT */}
      <section className="lm-section" data-aos="fade-right">
        <h2>About InterAI</h2>
        <p>
          InterAI is a modern AI-powered platform designed to help individuals and businesses
          automate tasks, improve workflows, and enhance decision-making using advanced
          artificial intelligence.
        </p>
      </section>

      {/* FEATURES */}
      <section className="lm-section">
        <h2 data-aos="fade-up">What We Offer</h2>
        <div className="lm-features">
          {[
            { title: "AI Automation", desc: "Automate repetitive tasks and save valuable time." },
            { title: "Smart Insights", desc: "Get data-driven insights to make better decisions." },
            { title: "Secure Platform", desc: "Your data is protected with enterprise-grade security." }
          ].map((feature, index) => (
            <div
              className="lm-card"
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150} // stagger cards
            >
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRIVACY POLICY */}
      <section className="lm-section" data-aos="fade-left">
        <h2>Privacy Policy</h2>
        <p>
          We respect your privacy. InterAI collects only necessary user data such as name,
          email, and usage activity to improve our services.
        </p>
        <ul>
          <li>We do not sell your data.</li>
          <li>Your information is securely stored.</li>
          <li>You can request deletion anytime.</li>
        </ul>
      </section>

      {/* TERMS */}
      <section className="lm-section" data-aos="fade-right">
        <h2>Terms & Conditions</h2>
        <p>
          By using InterAI, you agree to use the platform responsibly. You must not misuse
          the service for illegal activities or attempt to harm the system.
        </p>
      </section>

      {/* CTA */}
      <section className="lm-cta" data-aos="zoom-in">
        <h2>Ready to Get Started?</h2>
        <p>Join InterAI and transform your workflow today.</p>
        <button>Get Started</button>
      </section>

    </div>
  );
};

export default LearnMore;