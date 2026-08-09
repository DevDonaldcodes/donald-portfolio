import "./Hero.css";
import donald from "../../assets/donald-optimized.webp";

import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

import {
  FaGithub,
  FaEnvelope,
  FaWhatsapp,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";

import {
  SiTypescript,
  SiFirebase,
} from "react-icons/si";

export default function Hero() {
  return (
    <section className="hero" id="hero">

      {/* =========================
          LEFT SIDE
      ========================= */}
      <div className="hero-left">

        <motion.p
          className="hero-tag"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
        >
          👋 Welcome to my portfolio
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
        >
          DEV <span>DONALD</span>
        </motion.h1>

        <h2 className="hero-heading">
          Building Modern
          <br />
          Web Experiences
        </h2>

        <TypeAnimation
          sequence={[
            "React Developer",
            2000,
            "Full Stack Developer",
            2000,
            "TypeScript Developer",
            2000,
            "Node.js Developer",
            2000,
          ]}
          wrapper="h3"
          speed={45}
          repeat={Infinity}
        />

        <p className="hero-description">
          I'm a full-stack developer passionate about building responsive,
          scalable and user-friendly web applications using React,
          TypeScript, Node.js and Firebase. Every project I build helps
          me grow while solving real-world problems.
        </p>

        {/* =========================
            HERO BUTTONS
        ========================= */}
        <div className="hero-buttons">

          {/* PROJECTS */}
          <a
            href="#projects"
            className="primary-btn"
          >
            Explore My Work
          </a>

          {/* CONTACT */}
          <a
            href="#contact"
            className="secondary-btn"
          >
            Let's Connect
          </a>

        </div>

        {/* =========================
            SOCIAL LINKS
        ========================= */}
        <div className="hero-social">

          {/* GITHUB */}
          <a
            href="https://github.com/DevDonaldcodes"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          {/* EMAIL */}
          <a
            href="mailto:devdonaldcodes@gmail.com"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>

          {/* WHATSAPP */}
          <a
            href="https://wa.me/2349021677288"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            <FaWhatsapp />
          </a>

        </div>

      </div>

      {/* =========================
          RIGHT SIDE
      ========================= */}
      <div className="hero-right">

        <div className="hero-glow"></div>

        <motion.img
          src={donald}
          alt="Dev Donald"
          className="hero-image"
          animate={{
            y: [-8, 8, -8],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
          }}
        />

        {/* TECH STACK CARD */}
        <motion.div
          className="tech-card"
          animate={{
            y: [-10, 10, -10],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
          }}
        >

          <h4>⚡ Tech Stack</h4>

          <div className="tech-item">
            <FaReact />
            <span>React</span>
          </div>

          <div className="tech-item">
            <SiTypescript />
            <span>TypeScript</span>
          </div>

          <div className="tech-item">
            <FaNodeJs />
            <span>Node.js</span>
          </div>

          <div className="tech-item">
            <SiFirebase />
            <span>Firebase</span>
          </div>

        </motion.div>

      </div>

    </section>
  );
}