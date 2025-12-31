import React from "react";
import { NavLink, Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <header className="navbar shadow-sm bg-white">
      <div className="container d-flex align-items-center justify-content-between py-2">
        <div className="nav-logo">
          <Link to="/" className="navbar-brand mb-0 h1">
            RealEstate
          </Link>
        </div>
        <nav className="nav-links d-flex gap-3">
          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>
          <NavLink to="/about" className="nav-link">
            About
          </NavLink>
          <NavLink to="/services" className="nav-link">
            Properties
          </NavLink>
          <NavLink to="/contact" className="nav-link">
            Contact
          </NavLink>
          <NavLink to="/login" className="nav-link">
            Login
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
