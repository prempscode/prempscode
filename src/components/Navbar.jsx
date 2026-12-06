import { useState } from "react";
import { NavLink } from "react-router-dom";

import "./index.css";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinkClassName = ({ isActive }) =>
    `link${isActive ? " active" : ""}`;

  return (
    <nav
      className={`navbar${isMenuOpen ? " is-open" : ""}`}
      onKeyDown={(event) => {
        if (event.key === "Escape") setIsMenuOpen(false);
      }}
    >
      <button
        className="nav-toggle"
        type="button"
        aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isMenuOpen}
        aria-controls="primary-navigation"
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        <span className="nav-toggle-line" aria-hidden="true" />
        <span className="nav-toggle-line" aria-hidden="true" />
        <span className="nav-toggle-line" aria-hidden="true" />
      </button>
      <div
        className={`nav-links${isMenuOpen ? " is-open" : ""}`}
        id="primary-navigation"
      >
        <div className="nav-links-content">
          <NavLink
            className={navLinkClassName}
            to={"/"}
            onClick={() => setIsMenuOpen(false)}
          >
            Prem PS
          </NavLink>
          <NavLink
            className={navLinkClassName}
            to={"/llot"}
            onClick={() => setIsMenuOpen(false)}
          >
            LLOT
          </NavLink>
          <NavLink
            className={navLinkClassName}
            to={"/about"}
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
