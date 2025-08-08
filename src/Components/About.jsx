import React from 'react';
import './About.css';

function About() {
  return (
    <section className="about-section">
      <div className="about-container">
        <h2>About Me</h2>
        <p>
          Hello! I’m <strong>Gali Lakshmi</strong>, a passionate and creative web developer
          from India with a strong focus on building modern, responsive, and
          user-friendly websites. I specialize in <strong>React.js</strong>, <strong>JavaScript</strong>,
          <strong> HTML</strong>, and <strong>CSS</strong>, and I enjoy turning ideas into
          functional and visually appealing digital experiences.
        </p>
        <p>
          My journey in web development started with curiosity and has grown
          into a deep passion for clean code, problem-solving, and creating
          designs that leave an impact. I believe in continuous learning and
          keeping up with the latest technologies to deliver the best solutions
          for every project I work on.
        </p>

        <div className="about-grid">
          <div className="about-box">
            <h3>Frontend</h3>
            <ul>
              <li>HTML, CSS, JavaScript</li>
              <li>React, Bootstrap, Tailwind CSS</li>
              <li>Responsive Design & UI/UX</li>
            </ul>
          </div>
          <div className="about-box">
            <h3>Backend</h3>
            <ul>
              <li>Node.js & Express</li>
              <li>MongoDB & Firebase</li>
              <li>REST APIs Integration</li>
            </ul>
          </div>
          <div className="about-box">
            <h3>Tools & Workflow</h3>
            <ul>
              <li>Git & GitHub</li>
              <li>VS Code</li>
              <li>Postman & Figma</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
