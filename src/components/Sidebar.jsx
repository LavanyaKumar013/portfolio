import React, { useState } from "react";
import "./Sidebar.css";

function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Toggle button */}
      <button
        className={`arrow-btn ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
      >
        &gt;
      </button>

      {/* Sidebar */}
      <nav className={`sidebar ${open ? "open" : ""}`}>
        <ul className="sidebar-links">
          <li><a href="#about" onClick={() => setOpen(false)}>About</a></li>
          <li><a href="#projects" onClick={() => setOpen(false)}>Projects</a></li>
          <li><a href="#resume" onClick={() => setOpen(false)}>Resume</a></li>
          <li><a href="#skills" onClick={() => setOpen(false)}>Skills</a></li>
          <li><a href="#contact" onClick={() => setOpen(false)}>Contact</a></li>
        </ul>
      </nav>

      {/* Overlay (click to close) */}
      {open && <div className="overlay" onClick={() => setOpen(false)}></div>}
    </>
  );
}

export default Sidebar;
