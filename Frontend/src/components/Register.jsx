import React, { useEffect, useState } from "react";
import "../css/register.css";
import axios from "axios";
import { toast } from "react-toastify";

const Register = ({ onClose, onSwitchToLogin }) => {
  const [form, setform] = useState({
    name: "",
    email: "",
    password: ""
  });

  useEffect(() => {
    // Disable scroll
    document.body.style.overflow = "hidden";

    return () => {
      // Enable scroll when modal closes
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleregister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:2005/api/register", form);

      toast.success("🎉 Registered Successfully!");

      setform({ name: "", email: "", password: "" });

      onClose();
      onSwitchToLogin();

    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "❌ Registration Failed");
    }
  };

  const handlechange = (e) => {
    setform({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>

        <button className="close-btn" onClick={onClose}>
          &times;
        </button>

        <h2 className="modal-title">Register</h2>

        {/* ✅ FIXED */}
        <form className="register-form" onSubmit={handleregister}>
          <input
            type="text"
            placeholder="Username"
            name="name"
            value={form.name}
            required
            onChange={handlechange}
          />

          <input
            type="email"
            placeholder="Email"
            name="email"
            value={form.email}
            required
            onChange={handlechange}
          />

          <input
            type="password"
            placeholder="Password"
            name="password"
            value={form.password}
            required
            onChange={handlechange}
          />

          <button className="submit-btn" type="submit">
            Register
          </button>
        </form>

        {/* ✅ FIXED SWITCH */}
        <p className="switch-text">
          Already have an account?{" "}
          <span
            className="switch-link"
            onClick={() => {
              onClose(); // close register
              onSwitchToLogin(); // open login
            }}
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
};

export default Register;