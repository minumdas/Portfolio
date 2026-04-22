import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaXmark } from "react-icons/fa6";
import "./Navbar.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('shrink');
  } else {
    navbar.classList.remove('shrink');
  }
});

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        Minu M Das / <span style={{ fontWeight: "normal" }}>Developer</span>
      </div>

      {/* Hamburger / Close Icon */}
      <div className="menu-icon" onClick={() => setOpen(!open)}>
        {open ? <FaXmark size={25} /> : <FaBars size={25} />}
      </div>

      {/* Nav Links */}
      <ul className={`nav-links ${open ? "open" : ""}`}>
        <li>
          <NavLink
            to="/#about"
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={() => setOpen(false)}
          >
            About
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/resume"
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={() => setOpen(false)}
          >
            Resume
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/projects"
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={() => setOpen(false)}
          >
            Projects
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/contact"
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={() => setOpen(false)}
          >
            Contact
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
