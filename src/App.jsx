import "./App.css";
import { DiPython, DiJava, DiHtml5, DiCss3, DiJavascript1 } from "react-icons/di";
import { SiC, SiAdobeindesign } from "react-icons/si"; // C language icon

import Contact from "./components/Contact";
import Empty from "./components/Empty";
import Sidebar from "./components/Sidebar";
import Social from "./components/Social";


function App() {
  return (
    <div className="container">

      <Sidebar />
      <Social/>
      

      {/* Hero Section */}
      <header className="hero">
        <img src="kumar.jpg" alt="my img" className="logo-img" />
        <h2>Hi, I'm Kumar 👋</h2>
        <p>Aspiring Software Engineer | Web Developer | MERN stack | AI & ML Enthusiast </p>
      </header>

      {/* About */}
      <section id="about">
        <h2>About Me</h2>
        <p className="about">
          I am a passionate Computer Science student with hands-on experience in html5,js,
          AI, ML, and Python. I enjoy solving problems, learning new technologies,
          and building impactful projects.
        </p>
      </section>

      {/* Skills */}
      <section id="skills">
        <h2>Skills</h2>
        <div className="skills-icons">
          <DiPython title="Python" className="skill-icon" />
          <DiJava title="Java" className="skill-icon" />
          <SiC title="C" className="skill-icon" />
          <DiHtml5 title="HTML" className="skill-icon" />
          <DiCss3 title="CSS" className="skill-icon" />
          <DiJavascript1 title="JavaScript" className="skill-icon" />
          {/* <SiAdobeindesign title="SiAdobeindesign" className="skill-icon"/> */}

        </div>
      </section>

      {/* Projects */}
      <section id="projects">
        <h2>Projects</h2>
        <div className="project-list">
          <div className="project-card">
            <h3>AI & ML Internship Project</h3>
            <p>
             The_life- predecting the heart diseases 
            </p>
          </div>
          <div className="project-card">
            <h3>Python Basics Project</h3>
            <p>
              Completed Coding Ninjas assignments and earned an Excellence Certificate.
            </p>
          </div>
          <div className="project-card">
            <h3>Portfolio Website</h3>
            <p>

              <a href="https://kumar-batchu-portfolio.vercel.app/" id="portfolio" target="_blank"><img
                src="portfolio.jpg"
                alt="Portfolio preview"
                className="port" />
              </a>
              Designed a responsive personal portfolio using React and CSS.
            </p>
          </div>
        </div>
      </section>

      {/* Education Flowchart */}
      <section id="education">
        <h2> Education</h2>
        <div className="education-flowchart">
          <div className="edu-node">
            <h3>SSC</h3>
            <p>NRI Vikaas Avanigadda (2020)</p>
            <p>10 GPA</p>
          </div>
          <div className="arrow">↓</div>

          <div className="edu-node">
            <h3>Diploma</h3>
            <p>Divi Seema Polytechnic (2020–2023)</p>
            <p>8.9 CGPA</p>
          </div>
          <div className="arrow">↓</div>

          <div className="edu-node">
            <h3>B.Tech</h3>
            <p>Bapatla Engineering College (2023–2026)</p>
            <p>Pursuing</p>
          </div>
        </div>

        {/* resume */}
      </section>
      <section id="resume">
        <h2> resume</h2>
        <a className="btn" href="Kumar_Resume.pdf" download="Kumar_Resume.pdf">Download Resume</a>
      </section>


      {/* Contact */}
      <section id="contact">
        <Contact></Contact>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} B.L. Kumar </p>
      </footer>
    </div>
  );
}

export default App;
