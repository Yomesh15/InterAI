import React, { useState, useEffect } from "react";
import "../css/contact.css";
import axios from "axios";
import AOS from "aos";
import "aos/dist/aos.css";
import { toast } from "react-toastify";

const Contact = () => {
  const [form, setform] = useState({
    name: "",
    email: "",
    message: ""
  });

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-out",
      once: true,
      mirror: false,
    });
  }, []);

  const handlechange = (e) => {
    setform({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:2005/api/message", form);
      toast.success("Message Sent!");
      setform({ name: "", email: "", message: "" });
    } catch (error) {
      console.log(error);
      toast.error("Failed to Send Message!");
    }
  };

  return (
    <div className="contact-page">

      <section className="contact-hero" data-aos="fade-down">
        <h1 className="contact-title">Contact Us</h1>
        <p className="contact-subtitle">
          Have questions or need help? We'd love to hear from you.
        </p>
      </section>

      <div className="contact-container">

        {/* Left Info Section */}
        <div className="contact-info" data-aos="fade-right">
          <h2>Get in Touch</h2>
          <p>Email: support@interai.com</p>
          <p>Phone: +91 8955770391</p>
          <p>Location: Rajasthan, India</p>
        </div>

        {/* Right Form Section */}
        <form className="contact-form" data-aos="fade-left" onSubmit={handlesubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={form.name}
            name="name"
            onChange={handlechange}
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            value={form.email}
            name="email"
            onChange={handlechange}
            required
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            value={form.message}
            name="message"
            onChange={handlechange}
            required
          ></textarea>
          <button type="submit">Send Message</button>
        </form>

      </div>
    </div>
  );
};

export default Contact;