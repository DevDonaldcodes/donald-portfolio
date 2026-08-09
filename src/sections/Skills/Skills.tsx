import "./Skills.css";
import { motion } from "framer-motion";
import { FaReact, FaNodeJs, FaGitAlt } from "react-icons/fa";
import { SiTypescript, SiVite } from "react-icons/si";

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <motion.div
        className="skills-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span>TECH STACK</span>

        <h2>
          Technologies I <strong>Work With</strong>
        </h2>

        <p>
          Technologies and tools I use to build modern web applications.
        </p>
      </motion.div>

      <div className="skills-grid">
        <div className="skill-card">
          <FaReact />
          <h3>Frontend</h3>

          <div className="skill-list">
            <span>
              <FaReact /> React
            </span>

            <span>
              <SiTypescript /> TypeScript
            </span>

            <span>HTML5</span>
            <span>CSS3</span>
            <span>
              <SiVite /> Vite
            </span>
          </div>
        </div>

        <div className="skill-card">
          <FaNodeJs />
          <h3>Backend</h3>

          <div className="skill-list">
            <span>
              <FaNodeJs /> Node.js
            </span>

            <span>Firebase</span>
            <span>REST API</span>
          </div>
        </div>

        <div className="skill-card">
          <FaGitAlt />
          <h3>Tools</h3>

          <div className="skill-list">
            <span>
              <FaGitAlt /> Git
            </span>

            <span>GitHub</span>
            <span>VS Code</span>
            <span>Vite</span>
          </div>
        </div>
      </div>
    </section>
  );
}