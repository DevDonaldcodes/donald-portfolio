import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { FaBars, FaTimes, FaGithub } from "react-icons/fa";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const downloadCV = async () => {
    try {
      const response = await fetch("/cv.pdf");

      if (!response.ok) {
        throw new Error("CV could not be found");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "Dev-Donald-CV.pdf";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("CV download failed:", error);
      window.open("/cv.pdf", "_blank");
    }
  };

  return (
    <header className={scrolled ? "navbar scrolled" : "navbar"}>

      {/* LOGO */}
      <Link
        to="hero"
        smooth
        duration={500}
        className="logo"
        onClick={closeMenu}
      >
        Dev<span>Donald</span>
      </Link>

      {/* MOBILE MENU BUTTON */}
      <div
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* NAVIGATION */}
      <nav className={menuOpen ? "nav-links active" : "nav-links"}>

        <Link
          to="hero"
          smooth
          duration={500}
          spy
          offset={-80}
          activeClass="active"
          onClick={closeMenu}
        >
          Home
        </Link>

        <Link
          to="about"
          smooth
          duration={500}
          spy
          offset={-80}
          activeClass="active"
          onClick={closeMenu}
        >
          About
        </Link>

        <Link
          to="skills"
          smooth
          duration={500}
          spy
          offset={-80}
          activeClass="active"
          onClick={closeMenu}
        >
          Skills
        </Link>

        <Link
          to="projects"
          smooth
          duration={500}
          spy
          offset={-80}
          activeClass="active"
          onClick={closeMenu}
        >
          Projects
        </Link>

        <Link
          to="services"
          smooth
          duration={500}
          spy
          offset={-80}
          activeClass="active"
          onClick={closeMenu}
        >
          Services
        </Link>

        <Link
          to="contact"
          smooth
          duration={500}
          spy
          offset={-80}
          activeClass="active"
          onClick={closeMenu}
        >
          Contact
        </Link>

        {/* GITHUB */}
        <a
          href="https://github.com/DevDonaldcodes"
          target="_blank"
          rel="noopener noreferrer"
          className="github-nav"
          onClick={closeMenu}
          aria-label="Visit my GitHub"
        >
          <FaGithub />
          <span>GitHub</span>
        </a>

        {/* MOBILE CV */}
        <button
          type="button"
          className="cv-btn mobile-btn"
          onClick={() => {
            closeMenu();
            downloadCV();
          }}
        >
          Download CV
        </button>

      </nav>

      {/* DESKTOP CV */}
      <div className="navbar-actions">
        <button
          type="button"
          className="cv-btn desktop-btn"
          onClick={downloadCV}
        >
          Download CV
        </button>
      </div>

    </header>
  );
}