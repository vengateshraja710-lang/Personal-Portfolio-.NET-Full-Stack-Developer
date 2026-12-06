
import "./App.css";

const skills = [
  {
    title: "Backend Development",
    items: ["C#", ".NET Core", ".NET 8", "ASP.NET Web API", "ASP.NET MVC", "WPF", "XAML"],
  },
  {
    title: "Frontend Development",
    items: ["React.js", "JavaScript", "HTML5", "CSS3"],
  },
  {
    title: "Database",
    items: ["PostgreSQL", "SQL Server", "Database Optimization"],
  },
  {
    title: "Tools & DevOps",
    items: ["Docker", "Git", "Postman", "Visual Studio", "VS Code", "CI/CD"],
  },
];

const projects = [
  {
    number: "01",
    title: "Employee Management System",
    description:
      "A full-stack employee management application designed to manage employee information and streamline administrative operations.",
    technologies: ["React.js", "ASP.NET Core", "PostgreSQL"],
    type: "Full Stack Application",
    link: "https://github.com/vengateshraja710-lang/dotnet-react-employee-management",
  },
  {
    number: "02",
    title: "Hospital Appointment Platform",
    description:
      "A web-first healthcare appointment platform concept designed to support appointment booking and different user roles.",
    technologies: ["React.js", "ASP.NET Core Web API", "PostgreSQL"],
    type: "Healthcare Application",
    link: "",
  },
  {
    number: "03",
    title: "Effective Ledger and Decentralization in Healthcare Using Blockchain",
    description:
      "An academic project exploring blockchain architecture, decentralized ledger concepts, security, and healthcare data management.",
    technologies: ["Java", "Blockchain", "Decentralized Systems"],
    type: "Blockchain Project",
    link: "",
  },
];

function App() {
  const resumeUrl = `${import.meta.env.BASE_URL}Vengatesh_R_Resume.pdf`;

  return (
    <div className="portfolio">
      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="logo">
          V<span>R.</span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-button">
          Let's Talk <span>↗</span>
        </a>
      </header>

      <main>
        {/* Hero */}
        <section className="hero section-container" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              SOFTWARE DEVELOPER
            </div>

            <p className="hero-intro">Hello, I'm</p>

            <h1>
              Vengatesh <span>R</span>
            </h1>

            <h2>
              .NET <span>Full Stack Developer</span>
            </h2>

            <p className="hero-description">
              Software Developer with 4+ years of experience building
              enterprise applications using .NET technologies, RESTful APIs,
              databases and modern frontend development.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                Explore My Work <span>↗</span>
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me
              </a>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/vengateshraja710-lang"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/vengatesh-r"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="glow-circle"></div>

            <div className="code-card">
              <div className="code-header">
                <div className="window-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span>developer.cs</span>
              </div>

              <div className="code-content">
                <p><span className="code-purple">public class</span> Developer</p>
                <p>{"{"}</p>
                <p className="indent">
                  <span className="code-blue">public string</span> Name =
                </p>
                <p className="indent code-green">"Vengatesh R";</p>
                <br />
                <p className="indent">
                  <span className="code-blue">public string</span> Role =
                </p>
                <p className="indent code-green">
                  ".NET Full Stack Developer";
                </p>
                <br />
                <p className="indent">
                  <span className="code-purple">public int</span> Experience =
                </p>
                <p className="indent code-orange">4;</p>
                <p>{"}"}</p>
              </div>

              <div className="code-footer">
                <span className="status-dot"></span>
                Building reliable software solutions
              </div>
            </div>

            <div className="floating-tag tag-one">C# / .NET</div>
            <div className="floating-tag tag-two">React.js</div>
            <div className="floating-tag tag-three">PostgreSQL</div>
          </div>
        </section>

        {/* Statistics */}
        <section className="stats-section section-container">
          <div className="stat-item">
            <h3>4+</h3>
            <p>Years Experience</p>
          </div>

          <div className="stat-item">
            <h3>.NET</h3>
            <p>Backend Development</p>
          </div>

          <div className="stat-item">
            <h3>React</h3>
            <p>Frontend Development</p>
          </div>

          <div className="stat-item">
            <h3>SQL</h3>
            <p>Database Development</p>
          </div>
        </section>

        {/* About */}
        <section className="section-container section" id="about">
          <div className="section-heading">
            <span className="section-label">GET TO KNOW ME</span>
            <h2>About <span>Me</span></h2>
          </div>

          <div className="about-card">
            <div className="about-symbol">{"</>"}</div>

            <div className="about-content">
              <h3>Building applications with purpose.</h3>

              <p>
                I am a Software Developer with 4+ years of experience in
                enterprise application development. My core expertise includes
                C#, .NET Core, .NET 8, RESTful Web APIs, PostgreSQL and SQL
                Server.
              </p>

              <p>
                I also work with React.js for frontend development and have
                technical knowledge of Docker and CI/CD. I enjoy solving
                technical challenges, improving application performance and
                developing reliable software solutions.
              </p>

              <div className="about-highlights">
                <span>✓ Enterprise Application Development</span>
                <span>✓ API Development</span>
                <span>✓ Database Optimization</span>
                <span>✓ Agile Development</span>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="section-container section" id="skills">
          <div className="section-heading">
            <span className="section-label">MY EXPERTISE</span>
            <h2>Technical <span>Skills</span></h2>
            <p>Technologies and tools I use to build software solutions.</p>
          </div>

          <div className="skills-grid">
            {skills.map((group, index) => (
              <div className="skill-card" key={group.title}>
                <div className="skill-number">
                  0{index + 1}
                </div>

                <h3>{group.title}</h3>

                <div className="skill-tags">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="section-container section" id="projects">
          <div className="section-heading">
            <span className="section-label">MY RECENT WORK</span>
            <h2>Featured <span>Projects</span></h2>
            <p>Projects that demonstrate my development experience and interests.</p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-type">{project.type}</span>
                </div>

                <div className="project-icon">{"</>"}</div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    View Project <span>↗</span>
                  </a>
                ) : (
                  <span className="project-status">
                    Project Overview
                  </span>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="section-container section contact-section" id="contact">
          <div className="contact-card">
            <div className="contact-content">
              <span className="section-label">LET'S CONNECT</span>

              <h2>
                Have a project in <span>mind?</span>
              </h2>

              <p>
                I'm interested in software development opportunities and
                connecting with professionals. Feel free to reach out.
              </p>

              <a
                href="mailto:vengateshraja710@gmail.com"
                className="primary-button"
              >
                Send Me an Email <span>↗</span>
              </a>

              {/* Resume buttons */}
              <div className="resume-actions">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resume-button"
                >
                  <span>▣</span> View Resume
                </a>

                <a
                  href={resumeUrl}
                  download="Vengatesh_R_Resume.pdf"
                  className="resume-button resume-download"
                >
                  <span>↓</span> Download Resume
                </a>
              </div>
            </div>

            <div className="contact-details">
              <div className="contact-detail">
                <span className="detail-icon">✉</span>
                <div>
                  <small>EMAIL</small>
                  <a href="mailto:vengateshraja710@gmail.com">
                    vengateshraja710@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <span className="detail-icon">in</span>
                <div>
                  <small>LINKEDIN</small>
                  <a
                    href="https://www.linkedin.com/in/vengatesh-r"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    linkedin.com/in/vengatesh-r
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <span className="detail-icon">⌘</span>
                <div>
                  <small>GITHUB</small>
                  <a
                    href="https://github.com/vengateshraja710-lang"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github.com/vengateshraja710-lang
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <span className="detail-icon">⌖</span>
                <div>
                  <small>LOCATION</small>
                  <span>Thanjavur, India</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <a href="#home" className="logo">
          V<span>R.</span>
        </a>

        <p>Designed & Built by Vengatesh R</p>

        <a href="#home" className="back-top">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}

export default App;
