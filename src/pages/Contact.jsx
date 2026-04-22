import React, { useState } from "react";
import { socialImage } from "../assets/assest"; // your social icons
import "./contact.css";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser"; // EmailJS

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // EmailJS send
    emailjs
      .send(
        "service_minu", //Service Id
        "template_rrreav8", // template ID
        formData,
        "DApq2ZUOyPuFWaAes" //public key
      )
      .then(
        (result) => {
          alert("Message sent successfully!");
          setFormData({ name: "", email: "", message: "" });
        },
        (error) => {
          alert("Oops! Something went wrong. Please try again.");
        }
      );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.6 }}
      className="resume_minu"
    >
      <div className="resume_sub">
        {/* Circle + Title */}
        <div className="circle-title-wrapper mb-4">
          <div className="my_element"></div>
          <h1 className="contact-title">Let's Talk</h1>
        </div>

        {/* Contact Info + Socials */}
        <div className="contact-info-wrapper">
          <div className="contact-info">
            <div className="contact-item">
              <i className="fa fa-envelope"></i>
              <span>Email: </span>
              <a href="mailto:minumdas@gmail.com">minumdas@gmail.com</a>
            </div>
            <div className="contact-item">
              <i className="fa fa-phone"></i>
              <span>Phone: </span>
              <a href="tel:+919633009563">+91 9633009563</a>
            </div>
          </div>

          <div className="social-icons">
                    {socialImage.map((social, idx) => (
                      <a
                        key={idx}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <img src={social.icon} alt={`social-${idx}`} />
                      </a>
                    ))}
                  </div>
        </div>

        {/* Contact Form */}
        <div className="form-wrapper">
          <div className="contact-container">
            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                rows="6"
                required
              />

              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
