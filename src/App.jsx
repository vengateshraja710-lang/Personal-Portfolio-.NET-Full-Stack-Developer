
import React from "react";

const skills = [
  { title: "Backend", items: ["C#", "ASP.NET Core", "Web API", "Entity Framework Core"] },
  { title: "Frontend", items: ["React.js", "JavaScript", "HTML5", "CSS3"] },
  { title: "Database", items: ["PostgreSQL", "SQL Server", "SQL"] },
  { title: "Cloud & DevOps", items: ["Docker", "Azure", "CI/CD", "Git & GitHub"] }
];

const projects = [
  {
    number: "01",
    category: "FULL STACK DEVELOPMENT",
    title: "Employee Management System",
    description: "A full-stack employee management application built with modern frontend and backend technologies.",
    tech: ["React.js", "ASP.NET Core", "PostgreSQL"]
  },
  {
    number: "02",
    category: "HEALTHCARE TECHNOLOGY",
    title: "Hospital Appointment Platform",
    description: "A web-based healthcare platform designed to support appointment booking and patient and doctor workflows.",
    tech: ["React.js", "ASP.NET Core Web API", "PostgreSQL"]
  },
  {
    number: "03",
    category: "BLOCKCHAIN & HEALTHCARE",
    title: "Effective Ledger and Decentralization in Healthcare Using Blockchain",
    description: "A project focused on applying blockchain-based decentralized ledger concepts to healthcare information management.",
    tech: ["Blockchain", "Decentralized Ledger", "Healthcare"]
  }
];

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <a className="brand" href="#home">V<span>.</span></a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a className="nav-cta" href="#contact">Let's Talk ↗</a>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              SOFTWARE DEVELOPER
            </div>

            <p className="eyebrow">HELLO, I'M VENGATESH R</p>

            <h1>
              Building Digital
              <br />
              <span>Experiences</span>
              <br />
              That Matter.
            </h1>

            <h2>.NET Full Stack Developer</h2>

            <p className="hero-description">
              4 years of .NET backend development experience.
              Passionate about building scalable applications
              using ASP.NET Core, React.js and modern technologies.
            </p>

            <div className="hero-actions">
              <a className="btn-primary" href="#projects">
                Explore Projects ↗
              </a>
              <a className="btn-secondary" href="#contact">
                Contact Me
              </a>
            </div>

            <div className="social-links">
              <a href="https://github.com/vengateshraja710-lang"
                 target="_blank" rel="noreferrer">GitHub ↗</a>
              <span>•</span>
              <a href="#contact">Let's Connect ↗</a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>
            <div className="code-card">
              <div className="code-header">
                <div className="window-dots">
                  <i></i><i></i><i></i>
                </div>
                <span>developer.cs</span>
              </div>
              <div className="code-body">
                <p><span className="code-purple">public class</span> Developer</p>
                <p>{"{"}</p>
                <p>&nbsp; <span className="code-blue">string</span> Name = <span className="code-green">"Vengatesh"</span>;</p>
                <p>&nbsp; <span className="code-blue">string</span> Role = <span className="code-green">".NET Developer"</span>;</p>
                <p>&nbsp; <span className="code-blue">string</span> Frontend = <span className="code-green">"React.js"</span>;</p>
                <p>&nbsp; <span className="code-purple">void</span> Build() {"{"}</p>
                <p>&nbsp;&nbsp; Create();</p>
                <p>&nbsp;&nbsp; Innovate();</p>
                <p>&nbsp; {"}"}</p>
                <p>{"}"}</p>
              </div>
              <div className="code-footer">
                <span>●</span> Always learning. Always building.
              </div>
            </div>
          </div>
        </section>

        <section className="stats">
          <div><strong>4+</strong><span>Years Experience</span></div>
          <div><strong>.NET</strong><span>Backend Development</span></div>
          <div><strong>React</strong><span>Frontend Development</span></div>
          <div><strong>Cloud</strong><span>Technology Learning</span></div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>About <span>Me</span></h2>
          </div>

          <div className="about-card">
            <div className="about-symbol">V<span>.</span></div>
            <div>
              <h3>Turning ideas into reliable applications.</h3>
              <p>
                I am a software developer with around 4 years of
                experience in .NET backend development. My experience
                includes building backend applications and working
                with APIs and relational databases.
              </p>
              <p>
                I am expanding my full-stack capabilities with React.js,
                Docker, Azure and CI/CD, with a focus on scalable,
                maintainable and user-friendly applications.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">MY EXPERTISE</p>
            <h2>Technical <span>Skills</span></h2>
            <p className="section-subtitle">
              Technologies and tools I work with and continue to develop.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={skill.title}>
                <span className="skill-number">0{index + 1}</span>
                <h3>{skill.title}</h3>
                <div className="skill-tags">
                  {skill.items.map(item => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">WHAT I'VE BUILT</p>
            <h2>Featured <span>Projects</span></h2>
            <p className="section-subtitle">
              Selected projects showcasing my development interests.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map(project => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-arrow">↗</span>
                </div>
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map(tech => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
          <h2>Let's Build Something <span>Great.</span></h2>
          <p>I'm interested in connecting with teams and professionals working on meaningful software.</p>
          <a className="btn-primary"
             href="https://github.com/vengateshraja710-lang"
             target="_blank" rel="noreferrer">
            Connect on GitHub ↗
          </a>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home">V<span>.</span></a>
        <p>© 2026 Vengatesh R. Built with React.js.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
