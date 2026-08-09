import "./Experience.css";
import { motion } from "framer-motion";

const journey = [
  {
    year: "2025",
    title: "Started My Coding Journey",
    description:
      "Began learning the fundamentals of web development with HTML, CSS and JavaScript while building small practice projects.",
  },
  {
    year: "2025",
    title: "Discovered React",
    description:
      "Started building modern user interfaces with React and learned component-based development and responsive design.",
  },
  {
    year: "2026",
    title: "Building Real Projects",
    description:
      "Focused on creating complete applications including my developer portfolio and an affiliate marketplace while improving my full-stack skills.",
  },
  {
    year: "Future",
    title: "Software Engineer",
    description:
      "Continuing to learn, collaborate and build software that solves real-world problems while growing into a professional full-stack engineer.",
  },
];

export default function Experience() {
  return (
    <section className="experience" id="experience">
      <motion.div
        className="experience-header"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">
          Learning <span>Journey</span>
        </h2>

        <p className="section-subtitle">
          Every project, every lesson and every challenge has helped shape my
          growth as a developer.
        </p>
      </motion.div>

      <div className="timeline">
        {journey.map((item, index) => (
          <motion.div
            key={index}
            className="timeline-item"
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="timeline-dot"></div>

            <div className="timeline-content">
              <span className="timeline-year">{item.year}</span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}