import React, { useEffect } from "react";
import "../css/hero.css";
import { Link, useNavigate } from "react-router-dom";
import scrollToTop from "../Function/scrollTo";
import AOS from "aos";
import "aos/dist/aos.css";

const Hero = ({ onStart }) => {
  const navigate = useNavigate()

  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      easing: "ease-out",
      once: true,     // animate only once
      mirror: false
    });
  }, []);

  return (
    <section className="hero">
      <div className="hero-container">

        {/* LEFT CONTENT */}
        <div className="hero-content" data-aos="fade-right">
          <h1 data-aos="fade-down" data-aos-delay="100">
            Crack Your Interviews with <span>AI</span>
          </h1>

          <p data-aos="fade-up" data-aos-delay="200">
            Practice real interview questions, get instant AI feedback,
            and improve your skills faster than ever.
          </p>

          <div className="hero-buttons" data-aos="fade-up" data-aos-delay="300">
            <Link to="/interview">
              <button className="primary-btn" onClick={() => {
                onStart;
                scrollToTop();
              }}>
                Start Interview
              </button>
            </Link>

            <button className="secondary-btn" onClick={() => {
              navigate("/learn-more");
              scrollToTop();
            }}>
              Learn More
            </button>
          </div>
        </div>

        <div className="hero-image" data-aos="fade-left" data-aos-delay="400">
          <img
            src="https://images.unsplash.com/photo-1694903089438-bf28d4697d9a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGFpfGVufDB8fDB8fHww"
            alt="AI Interview"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;