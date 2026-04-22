import React from "react";
import { socialImage, assets } from "../assets/assest"; // your icons and profile pic

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-top">
        <img src={assets.profilepic} alt="Profile" className="footer-profile" />
        <p className="footer-text">
          © {new Date().getFullYear()} Minu M Das. All Rights Reserved.
        </p>
      </div>

      <div className="footer-socials">
        {socialImage.map((icon, index) => (
          <a key={index} href="#" target="_blank" rel="noopener noreferrer">
            <img src={icon} alt={`Social ${index}`} className="social-icon" />
          </a>
        ))}
      </div>

      <div className="footer-contact">
        <p>Email: minumdas@gmail.com</p>
        <p>Phone: +91 9633009563</p>
      </div>
    </footer>
  );
};

export default Footer;
