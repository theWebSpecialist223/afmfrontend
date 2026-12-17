import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import logo from "../assets/pictures/logo.jpeg";

const Footer = () => (
  <footer className="church-footer">
    <div className="church-footer-main">
      <div className="church-footer-brand">
        <Link to="/" className="church-brand church-brand-footer">
          <img src={logo} alt="" />
          <span>
            <strong>AFM Dunamis</strong>
            <small>Revival Centre</small>
          </span>
        </Link>
        <p>A church family growing in faith, living for Jesus, and sharing hope.</p>
        <Link to="/contact" className="church-footer-visit">
          We’d love to meet you <FiArrowUpRight aria-hidden="true" />
        </Link>
      </div>
      <div className="church-footer-links">
        <div>
          <h2>Explore</h2>
          <Link to="/about">About Dunamis</Link>
          <Link to="/events">Events</Link>
          <Link to="/cellgroups">Cell groups</Link>
        </div>
        <div>
          <h2>Be part of it</h2>
          <Link to="/weekly">Weekly program</Link>
          <Link to="/calendar">Church calendar</Link>
          <Link to="/contact">Contact us</Link>
        </div>
      </div>
    </div>
    <div className="church-footer-bottom">
      <span>© {new Date().getFullYear()} AFM in Zimbabwe · Dunamis Revival Centre</span>
      <Link to="/">Rooted in Christ</Link>
    </div>
  </footer>
);

export default Footer;
