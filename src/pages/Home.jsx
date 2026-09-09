import { useState } from "react";
import Navbar from "../components/Navbar";
import Icon from "../components/Icon";
import "../styles/pages/Home.css";
import "../styles/pages/Enhancements.css";
import { useEffect } from "react";

export default function Home() {

  const [activeCategory, setActiveCategory] = useState("development");

  useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add("visible");
    }),
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
  return () => observer.disconnect();
}, []);

  return (
    <div>
      <Navbar />

      {/* Hero */}
      <section id="home" className="hero">
        <div className="hero-text">
          <p className="greeting">Hello<span className="dot">.</span></p>
          <p className="hero-name">I'm <strong>Manuelo</strong></p>
         <h1 className="hero-title">
          Web<br />Developer
        </h1>

        <div className="hero-skills">
          <span>Graphic Design</span>
          <span>UI/UX Design</span>
        </div>

          <div className="cta-buttons">
            <button className="btn-primary">Got a project?</button>
            <button className="btn-secondary">My resume</button>
          </div>
        </div>

        <div className="hero-img">
          <img src="./assets/profile.png" alt="Manuelo – Software Developer" />
        </div>
      </section>

      <ul className="tech-bar">
        <li>HTML</li>
        <li>JavaScript</li>
        <li>React</li>
        <li>Git</li>
      </ul>

      {/* About */}
      <section id="about" className="about-section reveal">
        <div className="about-grid">

          <div className="skills-col">

            <h3 className="section-label">Development</h3>

            <div className="skill-cards">

              <div
                className="skill-card"
                onClick={() => setActiveCategory("development")}
              >
                <Icon iconName="i_dev" />
                <span>Website Development</span>
              </div>

              <div
                className="skill-card"
                onClick={() => setActiveCategory("app")}
              >
                <Icon iconName="i_app" />
                <span>App Development</span>
              </div>

            </div>

            <h3 className="section-label">Design</h3>
            <div className="skill-cards">
              <div
                className="skill-card"
                onClick={() => setActiveCategory("graphics")}
              >
                <Icon iconName="i_graphics" />
                <span>Graphic Design</span>
              </div>

              <div
                className="skill-card"
                onClick={() => setActiveCategory("design")}
              >
                <Icon iconName="i_ux" />
                <span>UI/UX Design</span>
              </div>
            </div>
          </div>

          <div className="about-col ">
            <h2>About <span>me</span></h2>
            <p>
              I'm a passionate software development student who enjoys building
              modern and interactive web applications.
            </p>
            <p>
              I focus mainly on frontend development — React, HTML, CSS, and
              JavaScript — and love turning ideas into clean, user-friendly interfaces.
            </p>
            <p>
              I'm constantly learning new technologies through personal projects,
              with the goal of becoming a full-stack developer working on
              impactful digital products.
            </p>

                        {/* Education */}
            <div className="education-section">

              <h3 className="section-label">
                Education
              </h3>

              <div className="education-card">

                <div className="education-content">
                  <h4>ITU University </h4><span> 2023 - Present</span>
                  <p>
                    Web Development — Design Option
                  </p>
                </div>

                 <div className="education-year">
  
                </div>
              </div>
            </div>

            <div className="tools-section">

              <h3 className="section-label">
                Tools &amp; technologies
              </h3>
                <ul className="tools-list">

                  {activeCategory === "development" && (
                    <>
                      <li>React</li>
                      <li>JavaScript</li>
                      <li>Spring Boot</li>
                      <li>Laravel</li>
                      <li>PHP</li>
                      <li>Java</li>
                      <li>PostgreSQL</li>
                      <li>Git</li>
                    </>
                  )}

                  {activeCategory === "app" && (
                    <>
                      <li>React Native</li>
                      <li>Expo</li>
                      <li>Android Studio</li>
                      <li>Firebase</li>
                    </>
                  )}

                  {activeCategory === "graphics" && (
                    <>
                      <li>Photoshop</li>
                      <li>Illustrator</li>
                      <li>Adobe InDesign</li>
                    </>
                  )}

                  {activeCategory === "design" && (
                    <>
                      <li>Figma</li>
                      <li>UI Design</li>
                      <li>UX Research</li>
                      <li>Wireframing</li>
                    </>
                  )}

                </ul>
            </div>

          </div>

        </div>
      </section>


          {/* Projects */}
    <section id="projects" className="projects-section reveal">

      <h2 className="section-title">
        My <span>Projects</span>
      </h2>

      <div className="projects-grid">

        <div className="project-card">
          <img src="./assets/boutique.PNG" alt="Project 1" />
          <div className="project-info">
            <h3>E-commerce App</h3>
            <p>Springboot / Postgres / Bootstrap</p>
          </div>
        </div>

        <div className="project-card">
          <img src="./assets/film.PNG" alt="Project 2" />
          <div className="project-info">
          <h3>Mobile App UI/UX Design</h3>
          <p> Figma</p>
          </div>
        </div>

    <div className="project-card">
      <img src="./assets/print.png" alt="Project 3" />
      <div className="project-info">
        <h3>Mockup Plaque Immatriculation Mariage</h3>
        <p>Adobe: InDesign /  Photoshop</p>
      </div>
    </div>

  </div>

</section>

              {/* Contact */}
        <section id="contact" className="contact-section reveal">
          <div className="contact-grid">

            <div className="contact-info">
              <h2 className="contact-title">Let's build<br />something <span>together</span></h2>

              <p className="contact-description">
                Feel free to reach out for any project, collaboration or just to say hello 👋
              </p>

              <div className="contact-details">
                <div className="contact-item">
                  <Icon iconName="i_mail" /> 
                  <div>
                    <span className="contact-label">Email</span>
                    <a href="mailto:manuelo@email.com" className="contact-link">manuandrian76430121@email.com</a>
                  </div>
                </div>

                <div className="contact-item">
                  <Icon iconName="i_phone" />
                  <div>
                    <span className="contact-label">Phone</span>
                    <a href="tel:+261340000000" className="contact-link">+261 32 68 692 21</a>
                  </div>
                </div>

                <div className="contact-item">
                  <Icon iconName="i_map" />
                  <div>
                    <span className="contact-label">Location</span>
                    <span className="contact-text">Antananarivo, Madagascar</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-container">
              <form className="contact-form">
                <div className="input-group">
                  <input type="text" id="name" required placeholder=" " />
                  <label htmlFor="name">Your name</label>
                </div>

                <div className="input-group">
                  <input type="email" id="email" required placeholder=" " />
                  <label htmlFor="email">Your email</label>
                </div>

                <div className="input-group">
                  <textarea id="message" rows="4" required placeholder=" "></textarea>
                  <label htmlFor="message">Your message</label>
                </div>

                <button type="submit" className="btn-primary form-submit">
                  Send message
                </button>
              </form>
            </div>

          </div>
        </section>
    </div>
  );
}