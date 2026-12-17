import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { navItems } from "../constants";
import logo from "../assets/pictures/logo.jpeg";

const Header = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="church-header">
      <div className="church-header-top">
        <p>AFM in Zimbabwe <span>·</span> Dunamis Revival Centre</p>
        <Link to="/weekly">Join us this Sunday <FiArrowUpRight aria-hidden="true" /></Link>
      </div>
      <div className="church-header-main">
        <Link to="/" className="church-brand" aria-label="AFM Dunamis home" onClick={closeMobileMenu}>
          <img src={logo} alt="" />
          <span>
            <strong>AFM Dunamis</strong>
            <small>Revival Centre</small>
          </span>
        </Link>
        <button
          type="button"
          className="church-menu-toggle"
          aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="church-navigation"
          onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
        >
          {isMobileMenuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
        <nav
          className={`church-navigation${isMobileMenuOpen ? " is-open" : ""}`}
          id="church-navigation"
          aria-label="Main navigation"
        >
          {navItems.filter((item) => item.to !== "/" && item.to !== "/contact").map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={closeMobileMenu}
              className={({ isActive }) => `church-nav-link${isActive ? " is-active" : ""}`}
            >
              {item.text}
            </NavLink>
          ))}
          <Link to="/contact" className="church-header-cta" onClick={closeMobileMenu}>
            Plan a visit <FiArrowUpRight aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
