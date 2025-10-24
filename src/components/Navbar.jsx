import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
    return (
      <nav>
          <h2 id="logo">
            <Link to="/">Olufemi Fatunwase</Link>
          </h2>
          <ul className="navigation-items">
            <li><Link to="/about">About Me</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/skills">Skills</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
      </nav>
    )
};