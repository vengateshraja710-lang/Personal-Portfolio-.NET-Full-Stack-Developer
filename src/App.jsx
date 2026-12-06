            <div className="floating-note note-bottom"><span className="note-symbol">✦</span><span>React · PostgreSQL</span></div>
            <div className="hero-star star-one">✦</div>
            <div className="hero-star star-two">✧</div>
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO DISCOVER</a>
        </section>

        <section className="intro-strip">
          <div className="section-wrap intro-inner">
            <span>ENGINEERING</span><i>✦</i><span>APPLICATION DEVELOPMENT</span><i>✦</i><span>CONTINUOUS IMPROVEMENT</span><i>✦</i><span>COLLABORATION</span>
          </div>
        </section>

        <section className="content-section section-wrap" id="about">
          <div className="section-heading">
            <p className="section-overline">01 / A LITTLE ABOUT ME</p>
            <h2>Engineering with <em>purpose.</em></h2>
          </div>
          <div className="about-layout">
            <p className="about-lead">I’m a software developer who enjoys turning complex requirements into practical, maintainable software.</p>
            <div className="about-detail">
              <p>With 4+ years of experience in enterprise application development, my core strengths include C#, .NET Core/.NET 8, RESTful Web APIs, PostgreSQL, SQL Server, WPF and XAML.</p>
              <p>I also work with React.js and have technical experience with Docker and CI/CD. I value clean implementation, thoughtful collaboration, code quality and continuous learning.</p>
              <a className="text-link" href="#experience">Discover my experience <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="content-section expertise-section" id="expertise">
          <div className="section-wrap">
            <div className="section-heading heading-centered">
              <p className="section-overline">02 / WHAT I WORK WITH</p>
              <h2>Technical <em>expertise.</em></h2>
              <p className="heading-description">A practical toolkit for building, integrating and maintaining applications.</p>
            </div>
            <div className="expertise-grid">
              {skills.map((group) => (
                <article className="expertise-card" key={group.number}>
                  <div className="card-index">{group.number}</div>
                  <h3>{group.title}</h3>
                  <p className="expertise-description">{group.description}</p>
                  <div className="skill-list">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section section-wrap" id="experience">
          <div className="section-heading">
            <p className="section-overline">03 / PROFESSIONAL JOURNEY</p>
            <h2>Experience & <em>growth.</em></h2>
          </div>
          <div className="timeline">
            {experience.map((item, index) => (
              <article className="timeline-item" key={item.role}>
                <div className="timeline-marker"><span>{String(index + 1).padStart(2, "0")}</span></div>
                <div className="timeline-content">
                  <div className="timeline-top"><span className="timeline-period">{item.period}</span><span className="timeline-location">{item.location}</span></div>
                  <h3>{item.role}</h3>
                  <p className="timeline-company">{item.company}</p>
                  <p className="timeline-project">Project: {item.project}</p>
                  <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section projects-section" id="projects">
          <div className="section-wrap">
            <div className="section-heading projects-heading">
              <div><p className="section-overline">04 / SELECTED WORK</p><h2>Projects with <em>purpose.</em></h2></div>
              <p className="heading-description">A selection of development work and technical explorations.</p>
            </div>
            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-card-top"><span>{project.number}</span><span className="project-category">{project.category}</span></div>
                  <div className="project-glyph">{project.number === "03" ? "◇" : project.number === "02" ? "+" : "⌘"}</div>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-stack">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
                  {project.link ? <a className="project-link" href={project.link} target="_blank" rel="noopener noreferrer">{project.linkLabel} <Arrow /></a> : <span className="project-link project-link-muted">{project.linkLabel}</span>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-frame">
            <div className="contact-main">
              <p className="section-overline">05 / START A CONVERSATION</p>
              <h2>Let's create<br /><em>something valuable.</em></h2>
              <p className="contact-copy">Open to connecting with teams and professionals working on meaningful software solutions.</p>
              <a className="button button-gold" href="mailto:vengateshraja710@gmail.com">Get in touch <Arrow /></a>
              <div className="resume-panel">
                <div><span className="resume-label">MY PROFESSIONAL PROFILE</span><strong>Résumé / PDF</strong><small>View online or save a copy.</small></div>
                <div className="resume-actions">
                  <a className="resume-button resume-view" href={resumeUrl} target="_blank" rel="noopener noreferrer">View résumé <Arrow /></a>
                  <a className="resume-button resume-download" href={resumeUrl} download="Vengatesh_R_Resume.pdf">Download PDF <span>↓</span></a>
                </div>
              </div>
            </div>
            <div className="contact-aside">
              <div className="contact-detail"><span className="contact-icon">✉</span><div><small>EMAIL</small><a href="mailto:vengateshraja710@gmail.com">vengateshraja710@gmail.com</a></div></div>
              <div className="contact-detail"><span className="contact-icon">in</span><div><small>LINKEDIN</small><a href="https://www.linkedin.com/in/vengatesh-r" target="_blank" rel="noopener noreferrer">linkedin.com/in/vengatesh-r</a></div></div>
              <div className="contact-detail"><span className="contact-icon">⌘</span><div><small>GITHUB</small><a href="https://github.com/vengateshraja710-lang" target="_blank" rel="noopener noreferrer">github.com/vengateshraja710-lang</a></div></div>
              <div className="contact-detail"><span className="contact-icon">⌖</span><div><small>LOCATION</small><span>Thanjavur, India</span></div></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">V<span>R</span></span><span className="brand-name">VENGATESH R<small>SOFTWARE DEVELOPER</small></span></a>
        <p>Designed & built with care by Vengatesh R.</p>
        <a className="back-to-top" href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;
