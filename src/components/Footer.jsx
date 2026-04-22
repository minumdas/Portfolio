import React from "react";
import { socialImage, assets } from "../assets/assest"; // your icons and profile pic
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-left">
        <p>© {new Date().getFullYear()} Minu M Das. All Rights Reserved.</p>
      </div>

      <div className="footer-right">
        <div className="footer-socials">
  {socialImage.map((social, index) => (
    <a
      key={index}
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <img src={social.icon} alt={`Social ${index}`} className="social-icon" />
    </a>
  ))}
</div>


        <div className="footer-contact">
          <p>Email: minumdas@gmail.com</p>
          <p>Phone: +91 9633009563</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
