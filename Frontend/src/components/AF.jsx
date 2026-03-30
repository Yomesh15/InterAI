import React, { useEffect } from "react";
import "../css/af.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router-dom";
import scrollToTop from "../Function/scrollTo";



const AfterFeatures = () => {
  const navigate = useNavigate()

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-out",
      once: true
    });
  }, []);

  return (
    <section className="after-features">
      <div className="af-container">

        {/* Left Content */}
        <div className="af-left" data-aos="fade-right">
          <h2 data-aos="fade-down" data-aos-delay="100">Why Choose InterAI?</h2>
          <p data-aos="fade-up" data-aos-delay="200">
            We provide powerful AI-driven solutions to boost your productivity,
            automate workflows, and enhance user experience with cutting-edge technology.
          </p>

          <div className="af-stats">
            <div className="stat" data-aos="fade-up" data-aos-delay="300">
              <h3>10K+</h3>
              <span>Users</span>
            </div>
            <div className="stat" data-aos="fade-up" data-aos-delay="400">
              <h3>500+</h3>
              <span>Projects</span>
            </div>
            <div className="stat" data-aos="fade-up" data-aos-delay="500">
              <h3>99%</h3>
              <span>Success Rate</span>
            </div>
          </div>

          <button className="af-btn" data-aos="zoom-in" data-aos-delay="600" onClick={()=> {
            scrollToTop()
            navigate("/interview")
            }}>
            Get Started
          </button>
        </div>

        {/* Right Content */}
        <div className="af-right" data-aos="fade-left" data-aos-delay="200">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4712/4712027.png"
            alt="AI Illustration"
          />
        </div>

      </div>
    </section>
  );
};

export default AfterFeatures;