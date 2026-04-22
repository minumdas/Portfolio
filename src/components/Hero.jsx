import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ import useNavigate
import "./Hero.css";
import profilePic from "../assets/profile.jpg";
import { socialImage } from "../assets/assest";

const Hero = () => {
  const navigate = useNavigate(); // ✅ initialize navigate

  return (
    <section id="about" className="hero-section">
      {/* Profile Card */}
      <div className="profile-card">
        <img src={profilePic} alt="profile" />
        <h2>Minu M Das</h2>
        <p className="title_text">Full Stack Developer</p>

        <div className="social-icons">
          {socialImage.map((img, idx) => (
            <a key={idx} href="#">
              <img src={img} alt={`social-${idx}`} />
            </a>
          ))}
        </div>
      </div>

      {/* Intro Text */}
      <div className="intro-text">
        <h1>Hello, I'm Minu</h1>
        <p>
          I’m a meticulous full-stack developer driven by passion and creativity to bring ideas to life.
        </p>
        <div className="btn-group">
          <button className="btn btn-primary" onClick={() => navigate("/resume")}>
            Resume
          </button>
          <button className="btn btn-secondary" onClick={() => navigate("/projects")}>
            Projects
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
