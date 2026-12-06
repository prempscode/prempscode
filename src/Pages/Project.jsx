import { Link } from "react-router-dom";
import "./pages.css";
import deloitteLogo from "../assets/certificates/deloitte.jpeg";
import mastercardLogo from "../assets/certificates/mastercard.png";

const projects = [
  {
    id: "PROJ_001",
    name: "Pixel — An AI personal assistant for Google Workspace",
    description:
      "Built as a full-stack AI project: turns natural-language and voice requests into Google Tasks, Calendar events, Gmail drafts, and Drive searches, with per-user authentication and encrypted Google tokens. Email is sent only after user confirmation.",
    github: "https://github.com/prempscode/Pixel-AI-Personal-Assistant",
    demo: "https://pixel-ai-personal-assistant.vercel.app",
  },
  {
    id: "PROJ_002",
    name: "Quillbox - A private study space for college notes",
    description:
      "Built as a real-world full-stack project: multi-user, permission-checked on every request, with files streamed through the backend so access control cannot be bypassed by editing a URL.",
    github: "https://github.com/prempscode/Quillbox",
    demo: "https://quillbox-ruddy.vercel.app",
  },
  {
    id: "PROJ_003",
    name: "Svara — Music Playlist App",
    description:
      "A full-stack music playlist/streaming app (React + Node,Express,MongoDB) with JWT auth, track uploads with cover art via ImageKit, likes, albums, and user profiles.",
    github: "https://github.com/prempscode/svara",
    demo: "https://svara-phi.vercel.app",
  },
  {
    id: "PROJ_004",
    name: "React Learning Project",
    description:
      "A collection of small React projects built to explore component architecture, state management, hooks, and modern frontend development patterns.",
    github: "https://github.com/prempscode/learn-react-by-projects",
    demo: "https://learn-react-by-projects.vercel.app",
  },
];

const certificates = [
  {
    skills: ["Log Analysis", "Web Security"],
    logo: deloitteLogo,
    data: [
      "Completed a job simulation involving reading web activity logs",
      "Supported a client in a cyber security breach",
      "Answered questions to identify suspicious user activity",
    ],
    link: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_6a2a919dd12437d79007a79f_1786368907399_completion_certificate.pdf",
    tag: "job-simulation",
    via: "forge",
    company: "Deloitte",
  },
  {
    skills: ["SECURITY AWARENESS", "SECURITY TRAINING"],
    logo: mastercardLogo,
    data: [
      "Completed a job simulation where I served as an analyst on Mastercard’s Security Awareness Team",
      "Helped identify and report security threats such as phishing",
      "Analyzed and identified which areas of the business needed more robust security training and implemented training courses and procedures for those teams",
    ],
    link: "https://www.theforage.com/completion-certificates/mfxGwGDp6WkQmtmTf/vcKAB5yYAgvemepGQ_mfxGwGDp6WkQmtmTf_6a2a919dd12437d79007a79f_1786366882579_completion_certificate.pdf",
    tag: "job-simulation",
    via: "forge",
    company: "mastercard",
  },
];

const Project = () => {
  return (
    <div className="projects-page">
      <title>Projects &amp; Certifications | Prem PS</title>

      <div className="back-button">
        <Link to="/about" className="back-link">
          Back
        </Link>
      </div>

      <header className="projects-header">
        <h1 className="projects-title">Projects &amp; Certifications</h1>
        <p className="projects-intro">
          A selection of things I have built and certifications I have earned.
        </p>
      </header>

      <section className="projects-section" aria-labelledby="projects-heading">
        <div className="projects-section-heading">
          <h2 id="projects-heading" className="projects-section-title">
            Projects
          </h2>
          <span className="projects-count">{projects.length}</span>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-card-heading">
                <span className="project-id">{project.id}</span>
                <h3 className="project-name">{project.name}</h3>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-actions">
                <a
                  className="project-action"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub{" "}
                  <span className="project-action-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
                <a
                  className="project-action project-demo-action"
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live demo{" "}
                  <span className="project-action-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="projects-section certificates-section"
        aria-labelledby="certificates-heading"
      >
        <div className="projects-section-heading">
          <h2 id="certificates-heading" className="projects-section-title">
            Certifications
          </h2>
          <span className="projects-count">{certificates.length}</span>
        </div>

        <div className="certificates-list">
          {certificates.map((certificate) => (
            <article
              className="certificate-card"
              key={certificate.company}
            >
              <div className="certificate-header">
                <div className="certificate-company">
                  <img
                    className="certificate-company-logo"
                    src={certificate.logo}
                    alt={`${certificate.company} logo`}
                  />
                  <div className="certificate-company-info">
                    <h3 className="certificate-company-name">
                      {certificate.company}
                    </h3>
                    <span className="certificate-type">
                      {certificate.tag.replace("-", " ")} via {certificate.via}
                    </span>
                  </div>
                </div>
                <div className="certificate-skills">
                  {certificate.skills.map((skill) => (
                    <span className="certificate-skill" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <ul className="certificate-highlights">
                {certificate.data.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <a
                className="certificate-link"
                href={certificate.link}
                target="_blank"
                rel="noreferrer"
              >
                View certificate{" "}
                <span className="certificate-link-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Project;
