import React, { useState } from "react";
import "../css/navbar.css";
import { Link, useNavigate } from "react-router-dom";
import Register from "../components/Register";
import Login from "../components/Login";
import scrollToTop from "../Function/scrollTo"
import { toast } from "react-toastify";

const Navbar = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate()

  const [isOpen, setIsOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.success("Logged out successfully");


    setTimeout(() => {
      window.location.reload();
    }, 2000);
    navigate("/")
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="l"><h1 className="logo" onClick={() => scrollToTop()}>InterAI</h1></Link>

          <ul className={`nav-links ${isOpen ? "active" : ""}`}>
            <li><Link to="/" onClick={() => scrollToTop()}>Home</Link></li>
            <li><Link to="/about" onClick={() => scrollToTop()}>About</Link></li>
            <li><Link to="/services" onClick={() => scrollToTop()}>Services</Link></li>
            <li><Link to="/contact" onClick={() => scrollToTop()}>Contact</Link></li>

            <li>
              {!token ? (
                <button
                  className="btn btnhm"
                  onClick={() => {
                    setShowLogin(true)
                    scrollToTop()
                  }}

                >
                  Login
                </button>
              ) : (
                <button
                  className="btn logout-btn"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              )}
            </li>
          </ul>

          <div className="hamburger" onClick={toggleMenu}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div>
      </nav>

      {/* Login Modal */}
      {showLogin && !token && (
        <Login
          onClose={() => setShowLogin(false)}
          onSwitchToRegister={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
        />
      )}

      {/* Register Modal */}
      {showRegister && !token && (
        <Register
          onClose={() => setShowRegister(false)}
          onSwitchToLogin={() => {
            setShowRegister(false);
            setShowLogin(true);
          }}
        />
      )}
    </>
  );
};

export default Navbar;