
import React from "react";

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <h2>Vengatesh<span>.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <p className="greeting">HELLO, I'M</p>

        <h1>Vengatesh R</h1>

        <h2>
          .NET Full Stack Developer
        </h2>

        <p className="description">
          Building scalable web applications with
          ASP.NET Core, React.js and modern cloud
          technologies.
        </p>

        <a className="primary-btn" href="#projects">
          Explore My Work
        </a>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am a .NET Developer with 4 years of
          backend development experience.
          I am expanding my expertise in React.js,
          Docker, Azure and CI/CD.
        </p>
      </section>

      <section id="skills" className="section">
        <h2>Technical Skills</h2>
        <div className="skills">
          <span>C#</span>
          <span>ASP.NET Core</span>
          <span>Web API</span>
          <span>React.js</span>
          <span>JavaScript</span>
          <span>PostgreSQL</span>
          <span>SQL Server</span>
          <span>Docker</span>
          <span>Azure</span>
          <span>CI/CD</span>
        </div>
      </section>

      <section id="projects" className="section">
        <h2>Featured Projects</h2>

        <div className="project-card">
          <h3>Employee Management System</h3>
          <p>React.js, ASP.NET Core, PostgreSQL</p>
        </div>

        <div className="project-card">
          <h3>Hospital Appointment Platform</h3>
          <p>React.js, ASP.NET Core Web API</p>
        </div>

        <div className="project-card">
          <h3>Docker & CI/CD Application</h3>
          <p>Docker, Azure and CI/CD</p>
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Contact Me</h2>
        <p>Let's connect and build something great.</p>
        <a href="https://github.com/vengateshraja710-lang">
          GitHub Profile
        </a>
      </section>

      <footer>
        <p>© 2026 Vengatesh R. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
