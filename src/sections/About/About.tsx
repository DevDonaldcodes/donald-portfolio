import "./About.css";
import { motion } from "framer-motion";
import {
  FaCode,
  FaLaptopCode,
  FaRocket,
  FaLightbulb,
} from "react-icons/fa";

export default function About() {
  return (
    <section className="about" id="about">
      <motion.div
        className="about-header"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">
          About <span>Me</span>
        </h2>

        <p className="section-subtitle">
          Passionate about creating beautiful, responsive and scalable web
          applications while continuously learning modern technologies.
        </p>
      </motion.div>

      <div className="about-container">
        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3>Hello, I'm Donald 👋</h3>

          <p>
            I'm an aspiring Full Stack Developer from Nigeria with a passion
            for designing modern user interfaces and building web applications
            that are clean, fast, and user-friendly.
          </p>

          <p>
            I enjoy turning ideas into real projects using React, TypeScript,
            Node.js, Firebase, and other modern web technologies. Every project
            I build helps me improve my skills and prepares me for professional
            software development.
          </p>

          <p>
            I'm currently waiting for university admission while dedicating my
            time to learning, building, and improving every day. My goal is to
            become a software engineer who creates solutions that make a real
            impact.
          </p>
        </motion.div>

        <motion.div
          className="about-grid"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="about-card">
            <FaCode className="icon" />
            <h4>Frontend</h4>
            <p>React, TypeScript, HTML, CSS</p>
          </div>

          <div className="about-card">
            <FaLaptopCode className="icon" />
            <h4>Backend</h4>
            <p>Node.js, Firebase, REST APIs</p>
          </div>

          <div className="about-card">
            <FaRocket className="icon" />
            <h4>Current Focus</h4>
            <p>Building real-world projects and improving every day.</p>
          </div>

          <div className="about-card">
            <FaLightbulb className="icon" />
            <h4>Mindset</h4>
            <p>Always learning, creating, and solving problems.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}