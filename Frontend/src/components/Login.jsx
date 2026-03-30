import React, { useEffect, useState } from "react";
import "../css/login.css";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = ({ onClose, onSwitchToRegister }) => {
  const navigate = useNavigate()
  const [form, setForm] = useState({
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

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:2005/api/login", form);

      toast.success("🔥 Login Successful!");

      localStorage.setItem("token", res.data.token);
      
      navigate("/")

      onClose();
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "❌ Login Failed");
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>

        <button className="close-btn" onClick={onClose}>
          &times;
        </button>

        <h2 className="modal-title">Login</h2>

        <form className="login-form" onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            name="email"
            value={form.email}
            required
            onChange={handleChange}
          />

          <input
            type="password"
            placeholder="Password"
            name="password"
            value={form.password}
            required
            onChange={handleChange}
          />

          <button className="submit-btn" type="submit">
            Login
          </button>
        </form>

        {/* NEW PART 👇 */}
        <p className="switch-text">
          Don’t have an account?{" "}
          <span
            className="switch-link"
            onClick={() => {
              onClose(); // close login
              onSwitchToRegister(); // open register
            }}
          >
            Register
          </span>
        </p>

      </div>
    </div>
  );
};

export default Login;