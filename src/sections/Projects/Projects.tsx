import "./Projects.css";
import { motion } from "framer-motion";

import {
  FaGithub,
  FaExternalLinkAlt,
  FaReact,
  FaCode,
} from "react-icons/fa";

import {
  SiFirebase,
  SiNodedotjs,
} from "react-icons/si";

const projects = [
  {
    title: "Affiliate Marketplace",
    subtitle: "Full Stack Marketplace Platform",
    description:
      "A scalable affiliate marketplace where vendors can list products, affiliates can promote them, and commissions can be tracked through a modern dashboard. This project is currently under development.",
    tech: ["React", "TypeScript", "Node.js", "Firebase"],
    github: "",
    demo: "",
    status: "In Development",
    icon: <SiFirebase />,
  },

  {
    title: "Food-Chan",
    subtitle: "Food Web Application",
    description:
      "A modern food-focused web application built to provide a clean and user-friendly browsing experience with responsive layouts and a polished interface.",
    tech: ["React", "TypeScript", "CSS"],
    github: "https://github.com/DevDonaldcodes/Food-chan",
    demo: "https://food-chan.netlify.app/",
    status: "Live",
    icon: <FaReact />,
  },

  {
    title: "Dev Donald Portfolio",
    subtitle: "Personal Developer Portfolio",
    description:
      "My personal developer portfolio built to showcase my skills, projects, technologies, and experience while providing a modern and interactive user experience.",
    tech: ["React", "TypeScript", "Framer Motion"],
    github: "https://github.com/DevDonaldcodes/first-website",
    demo: "https://devdonaldcodes.netlify.app/",
    status: "Live",
    icon: <FaCode />,
  },
];

export default function Projects() {
  return (
    <section className="projects" id="projects">

      {/* HEADER */}
      <motion.div
        className="projects-header"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">
          Featured <span>Projects</span>
        </h2>

        <p className="section-subtitle">
          Some of the projects I've built while learning modern software
          development and creating real-world solutions.
        </p>
      </motion.div>

      {/* PROJECT LIST */}
      <div className="projects-list">

        {projects.map((project, index) => (
          <motion.div
            className="project-card"
            key={project.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.15,
              duration: 0.7,
            }}
            viewport={{ once: true }}
          >

            {/* PROJECT ICON */}
            <div className="project-icon">
              {project.icon}
            </div>

            {/* PROJECT DETAILS */}
            <div className="project-details">

              <div className="project-top">
                <span className="project-subtitle">
                  {project.subtitle}
                </span>

                <span
                  className={`project-status ${
                    project.status === "Live"
                      ? "status-live"
                      : "status-development"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              {/* TECHNOLOGIES */}
              <div className="tech-stack">
                {project.tech.map((item) => (
                  <span key={item}>
                    {item}
                  </span>
                ))}
              </div>

              {/* PROJECT BUTTONS */}
              <div className="project-buttons">

                {/* GITHUB */}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="github-project-btn"
                  >
                    <FaGithub />
                    GitHub
                  </a>
                )}

                {/* LIVE DEMO */}
                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="live-project-btn"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>
                ) : (
                  <span className="project-coming-soon">
                    <SiNodedotjs />
                    Coming Soon
                  </span>
                )}

              </div>

            </div>
          </motion.div>
        ))}

      </div>

    </section>
  );
}