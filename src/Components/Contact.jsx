import React, { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import "./Contact.css";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      alert("Please fill in all fields.");
      return;
    }
    console.log("Form submitted:", form);
    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section className="contact-section">
      <h1 className="contact-main-title">📬 Get in Touch</h1>
      <p className="contact-intro">
        We'd love to hear from you! Fill out the form or use the details below to connect.
      </p>

      <div className="contact-container">
        {/* Left side - Info */}
        <div className="contact-info">
          <h2>Let's Chat</h2>
          <p>
            Whether you have a question, want to start a project or just want to
            say hi — we’d love to hear from you.
          </p>
          <div className="info-item">
            <FaMapMarkerAlt /> <span>123 Business Street, New York, USA</span>
          </div>
          <div className="info-item">
            <FaPhoneAlt /> <span>+1 234 567 890</span>
          </div>
          <div className="info-item">
            <FaEnvelope /> <span>contact@example.com</span>
          </div>
        </div>

        {/* Right side - Form */}
        <div className="contact-form-container">
          <h2>Contact Us</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name *"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email *"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject *"
              value={form.subject}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message *"
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit">Send Message</button>
            {submitted && (
              <p className="thank-you-msg">
                ✅ Thank you! Your message has been sent.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
