import { useState } from "react";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      <div className="navbar-container">
        <div className="container d-flex justify-content-between align-items-center">
          <h2 className="logo">N.SADID</h2>

          {/* Hamburger Icon */}
          <div
            className={`hamburger ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="line line1"></span>
            <span className="line line2"></span>
            <span className="line line3"></span>
          </div>

          <nav className={`navbar ${menuOpen ? "active" : ""}`}>
            <ul className="d-flex">
              <li><a className="nav-link" href="#hero">Home</a></li>
              <li><a className="nav-link" href="#about">About</a></li>
              <li><a className="nav-link" href="#services">Services</a></li>
              <li><a className="nav-link" href="#blog">Blog</a></li>
            </ul>
          </nav>
        </div>
      </div>

      <h1 className="hero-title">I'm Nasar Ahmad Sadid</h1>
      <p className="hero-desc">Front-End Developer & Database Engineer</p>
    </header>
  );
}

export default Header;
