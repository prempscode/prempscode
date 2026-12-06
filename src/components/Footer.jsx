import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import "./index.css";

const Footer = () => {
  return (
    <div className="footer-content">
      <div className="line"></div>
      <div className="footer-data">
        <div className="footer-links">
          <Link
            className="f-link"
            to="https://github.com/prempscode"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </Link>
          <Link
            className="f-link"
            to="https://www.linkedin.com/in/prempscode/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Linkedin
          </Link>
        </div>
        <ThemeToggle />
      </div>
    </div>
  );
};

export default Footer;
