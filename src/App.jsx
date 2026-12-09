
import "./App.css";

const skills = [
  {
    title: "Backend Development",
    items: [".NET 8", "C#", "ASP.NET Core", "RESTful Web API", "Entity Framework Core"],
  },
  {
    title: "Frontend Development",
    items: ["React.js", "JavaScript", "HTML5", "CSS3", "Responsive Design"],
  },
  {
    title: "Database & Tools",
    items: ["PostgreSQL", "SQL Server", "Git", "GitHub", "Docker"],
  },
  {
    title: "Cloud & DevOps",
    items: ["Microsoft Azure", "CI/CD", "GitHub Actions", "Deployment"],
  },
];

const projects = [
  {
    number: "01",
    category: "FULL STACK APPLICATION",
    title: "Employee Management System",
    description:
      "A full-stack application designed to manage employee information and streamline essential employee management operations.",
    technologies: ["React.js", "ASP.NET Core", "PostgreSQL"],
    link: "https://github.com/vengateshraja710-lang/dotnet-react-employee-management",
  },
  {
    number: "02",
    category: "HEALTHCARE TECHNOLOGY",
    title: "Hospital Appointment Platform",
    description:
      "A web-first healthcare appointment platform concept designed to support patients, doctors and administrators through a unified application.",
    technologies: ["React.js", "ASP.NET Core Web API", "PostgreSQL"],
    link: "https://github.com/vengateshraja710-lang",
  },
  {
    number: "03",
    category: "BLOCKCHAIN & HEALTHCARE",
    title: "Effective Ledger and Decentralization in Healthcare Using Blockchain",
    description:
      "A healthcare-focused blockchain project exploring decentralized ledger concepts for transparent, secure and reliable healthcare data management.",
    technologies: ["Blockchain", "Decentralized Ledger", "Healthcare"],
    link: "https://github.com/vengateshraja710-lang",
  },
];

function App() {
  const resumeUrl = `${import.meta.env.BASE_URL}Vengatesh_R_Resume.pdf`;

  return (
    <main>
      <nav className="navbar">
        <a className="brand" href="#home">
          VR<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact" className="nav-contact">Contact</a>
        </div>
      </nav>

      <section className="hero section" id="home">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot"></span>
            AVAILABLE FOR OPPORTUNITIES
          </div>

          <p className="hero-intro">HELLO, I'M</p>
          <h1>Vengatesh <span>R</span></h1>

          <h2>
            .NET Full Stack
            <br />
            <span>Developer</span>
          </h2>

          <p className="hero-description">
            Building reliable, scalable and meaningful digital solutions
            through modern technologies and thoughtful engineering.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              Explore My Work <span>↗</span>
            </a>

            <a
              className="btn btn-outline"
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              View Resume ↗
            </a>

            <a
              className="btn btn-outline"
              href={resumeUrl}
              download="Vengatesh_R_Resume.pdf"
            >
              Download Resume ↓
            </a>
          </div>

          <div className="hero-meta">
            <div>
              <strong>4+</strong>
              <span>Years of Experience</span>
            </div>
            <div>
              <strong>.NET</strong>
              <span>Backend Expertise</span>
            </div>
            <div>
              <strong>Full Stack</strong>
              <span>Development Focus</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="monogram">
            <span>V</span>
            <span>R</span>
          </div>

          <div className="visual-caption">
            <span>ENGINEERING</span>
            <span>EXCELLENCE</span>
          </div>

          <div className="visual-star">✦</div>
        </div>

        <div className="hero-bottom">PORTFOLIO / 2026</div>
      </section>

      <section className="section about-section" id="about">
        <div className="section-heading">
          <p className="section-label">01 / ABOUT ME</p>
          <h2>Engineering with <span>Purpose.</span></h2>
        </div>

        <div className="about-content">
          <div className="about-mark">“</div>

          <div>
            <p className="about-lead">
              I am a Software Developer with 4+ years of experience in
              enterprise application development.
            </p>

            <p className="about-description">
              My expertise includes C#, .NET Core, .NET 8, RESTful Web APIs,
              PostgreSQL, SQL Server, WPF and XAML. I also work with React.js
              and modern development tools, with a focus on clean code,
              performance, maintainability and dependable software solutions.
            </p>
          </div>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="section-heading">
          <p className="section-label">02 / TECHNICAL EXPERTISE</p>
          <h2>My Technical <span>Arsenal.</span></h2>

          <p className="section-subtitle">
            Technologies and tools I use to build modern software solutions.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((group, index) => (
            <article className="skill-card" key={group.title}>
              <span className="card-number">0{index + 1}</span>

              <h3>{group.title}</h3>

              <div className="skill-tags">
                {group.items.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-heading">
          <p className="section-label">03 / SELECTED WORK</p>
          <h2>Projects that <span>Make an Impact.</span></h2>

          <p className="section-subtitle">
            A selection of applications and concepts reflecting my technical
            interests and development experience.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-top">
                <span className="project-number">{project.number}</span>
                <span className="project-category">{project.category}</span>
              </div>

              <div className="project-symbol">✧</div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <a
                className="project-link"
                href={project.link}
                target="_blank"
                rel="noreferrer"
              >
                View on GitHub <span>↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section section" id="contact">
        <p className="section-label">04 / GET IN TOUCH</p>

        <h2>
          Let's Build Something <span>Exceptional.</span>
        </h2>

        <p>
          Interested in collaboration or new opportunities? Let's connect.
        </p>

        <div className="contact-details">
          <a href="tel:+919894462017">
            <span>PHONE</span>
            +91 9894462017
          </a>

          <a href="mailto:vengateshraja710@gmail.com">
            <span>EMAIL</span>
            vengateshraja710@gmail.com
          </a>
        </div>

        <div className="contact-actions">
          <a
            className="btn btn-primary"
            href="mailto:vengateshraja710@gmail.com"
          >
            Send Email ↗
          </a>

          <a
            className="btn btn-outline"
            href="https://github.com/vengateshraja710-lang"
            target="_blank"
            rel="noreferrer"
          >
            GitHub Profile ↗
          </a>
        </div>
      </section>

      <footer className="footer">
        <a className="brand" href="#home">
          VR<span>.</span>
        </a>

        <p>Designed & Built by Vengatesh R</p>

        <p>© 2026 All Rights Reserved.</p>
      </footer>
    </main>
  );
}

export default App;
