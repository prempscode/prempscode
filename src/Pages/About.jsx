import { Link } from "react-router-dom";
import GithubActivity from "../components/GithubActivity";

const About = () => {
  return (
    <>
      <div className="title">
        <title>About | Prem PS</title>
        <h1>About</h1>
      </div>
      <div className="body">
        <div className="link-section section-head ">
          <h3>Links</h3>
          <div className="lists">
            <ul>
              <li>
                <span>Github:</span>
                <a href="https://github.com/prempscode">@prempscode</a>
              </li>

              <li>
                <span>LinkedIn:</span>
                <a href="https://www.linkedin.com/in/prempscode/">
                  https://www.linkedin.com/in/prempscode/
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="me-section section-head ">
          <h3>Me</h3>
          <p>
            <span className="about-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </span>
            Odisha, India 🇮🇳
          </p>
        </div>

        <div className="education-section section-head ">
          <h3>Education</h3>
          <div className="college">
            <span className="education-school">
              <span className="about-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m2 9 10-5 10 5-10 5L2 9Z" />
                  <path d="M6 11v5c3.5 3 8.5 3 12 0v-5M22 9v6" />
                </svg>
              </span>
              Institute of Technical Education and Research (ITER), SOA
              University
            </span>
            <p className="course">Bachelor of Computer Applications (BCA)</p>
            <p className="expected-date">Graduation: October 2027</p>
          </div>
        </div>

        <div className="interest-section section-head ">
          <h3>Interests</h3>
          <p>A few things I like to do in my free time:</p>
          <div className="lists">
            <ul>
              <li>
                <span className="interest-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2Z" />
                  </svg>
                </span>
                <span>Exploring new tech products.</span>
              </li>
              <li>
                <span className="interest-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="4" width="16" height="13" rx="1.5" />
                    <path d="M2.5 20h19l-1.5-3H4l-1.5 3Z" />
                  </svg>
                </span>
                <span>Trying installing new OS.</span>
              </li>
              <li>
                <span className="interest-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 3h6v4l2 2v11H7V9l2-2V3Z" />
                    <path d="M9 7h6M10 13h4" />
                    <path d="M4 5v2M3 6h2M20 11v2M19 12h2" />
                  </svg>
                </span>
                <span>Cleaning my Gadgets.</span>
              </li>
              <li>
                <span className="interest-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="8" r="3" />
                    <path d="M3.5 19v-1.5A4.5 4.5 0 0 1 8 13h2a4.5 4.5 0 0 1 4.5 4.5V19h-11Z" />
                    <path d="M16 5.2a3 3 0 0 1 0 5.6M17 13.2a4.5 4.5 0 0 1 3.5 4.4V19h-3" />
                  </svg>
                </span>
                <span>Spending time with my family.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="projects-cta">
        <h3 className="projects-cta-heading">Projects &amp; Certifications</h3>
        <Link className="project-link" to="/projects">
          View my projects &amp; certifications →
        </Link>
      </div>
      <GithubActivity />
    </>
  );
};

export default About;
