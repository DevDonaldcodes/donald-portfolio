import "./Footer.css";

import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      {/* =========================
          FOOTER CONTAINER
      ========================== */}
      <div className="footer-container">

        {/* =========================
            BRAND
        ========================== */}
        <div className="footer-brand">
          <h2>
            Dev <span>Donald</span>
          </h2>

          <p>
            Building modern, scalable and user-friendly web applications with
            React, TypeScript and Node.js.
          </p>
        </div>

        {/* =========================
            QUICK LINKS
        ========================== */}
        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#hero">
            Home
          </a>

          <a href="#about">
            About
          </a>

          <a href="#skills">
            Skills
          </a>

          <a href="#projects">
            Projects
          </a>

          <a href="#services">
            Services
          </a>

          <a href="#contact">
            Contact
          </a>
        </div>

        {/* =========================
            CONNECT
        ========================== */}
        <div className="footer-social">
          <h3>Connect</h3>

          <div className="footer-icons">

            {/* GITHUB */}
            <a
              href="https://github.com/DevDonaldcodes"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <FaGithub />
            </a>

            {/* LINKEDIN */}
            <a
              href="https://www.linkedin.com/in/donald-obisanya-82a789428"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <FaLinkedin />
            </a>

            {/* EMAIL */}
            <a
              href="mailto:devdonaldcodes@gmail.com"
              aria-label="Email"
              title="Email"
            >
              <FaEnvelope />
            </a>

            {/* WHATSAPP */}
            <a
              href="https://wa.me/2349021677288"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
            >
              <FaWhatsapp />
            </a>

          </div>

          {/* BACK TO TOP */}
          <button
            className="back-top"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
          >
            <FaArrowUp />
          </button>
        </div>
      </div>

      {/* =========================
          FOOTER BOTTOM
      ========================== */}
      <div className="footer-bottom">
        <p>
          © 2026 Dev Donald. Built with React + TypeScript.
        </p>
      </div>

    </footer>
  );
}