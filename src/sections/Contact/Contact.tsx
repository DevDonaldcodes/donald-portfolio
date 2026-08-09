import "./Contact.css";
import { motion } from "framer-motion";
import { useState } from "react";

import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaPaperPlane,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

export default function Contact() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(
        "https://formspree.io/f/mgawoqbo",
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (response.ok) {
        form.reset();
        setStatus("success");

        setTimeout(() => {
          setStatus("idle");
        }, 4000);
      } else {
        setStatus("error");

        setTimeout(() => {
          setStatus("idle");
        }, 4000);
      }
    } catch (error) {
      console.error("Form submission error:", error);

      setStatus("error");

      setTimeout(() => {
        setStatus("idle");
      }, 4000);
    }
  };

  return (
    <section className="contact" id="contact">

      {/* =========================
          POPUP
      ========================== */}
      {status !== "idle" && (
        <motion.div
          className={`contact-popup ${
            status === "success"
              ? "popup-success"
              : status === "error"
              ? "popup-error"
              : "popup-sending"
          }`}
          initial={{
            opacity: 0,
            y: -30,
            scale: 0.9,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            y: -30,
            scale: 0.9,
          }}
        >
          {status === "sending" && (
            <>
              <div className="popup-spinner"></div>

              <div>
                <strong>Sending message...</strong>
                <span>Please wait a moment.</span>
              </div>
            </>
          )}

          {status === "success" && (
            <>
              <FaCheckCircle className="popup-icon" />

              <div>
                <strong>Message sent successfully!</strong>

                <span>
                  Thanks for reaching out. I'll get back to you soon.
                </span>
              </div>
            </>
          )}

          {status === "error" && (
            <>
              <FaTimesCircle className="popup-icon" />

              <div>
                <strong>Message could not be sent.</strong>

                <span>
                  Please try again or contact me directly.
                </span>
              </div>
            </>
          )}
        </motion.div>
      )}

      {/* =========================
          HEADER
      ========================== */}
      <motion.div
        className="contact-header"
        initial={{
          opacity: 0,
          y: 40,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
      >
        <h2 className="section-title">
          Get In <span>Touch</span>
        </h2>

        <p className="section-subtitle">
          Have a project, collaboration, or opportunity in mind? I'd love to
          hear from you.
        </p>
      </motion.div>

      {/* =========================
          CONTACT CONTENT
      ========================== */}
      <div className="contact-container">

        {/* =========================
            CONTACT INFO
        ========================== */}
        <motion.div
          className="contact-info"
          initial={{
            opacity: 0,
            x: -40,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
          }}
        >
          <h3>Let's Connect 👋</h3>

          <p>
            I'm always open to discussing new ideas, learning opportunities,
            and exciting web development projects.
          </p>

          {/* EMAIL */}
          <a
            href="mailto:devdonaldcodes@gmail.com"
            className="contact-item"
          >
            <FaEnvelope />

            <span>
              devdonaldcodes@gmail.com
            </span>
          </a>

          {/* WHATSAPP */}
          <a
            href="https://wa.me/2349021677288"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item"
          >
            <FaWhatsapp />

            <span>
              +234 902 167 7288
            </span>
          </a>

          {/* SOCIAL LINKS */}
          <div className="social-links">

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

          </div>
        </motion.div>

        {/* =========================
            CONTACT FORM
        ========================== */}
        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{
            opacity: 0,
            x: 40,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
          }}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />

          <textarea
            name="message"
            rows={6}
            placeholder="Your Message"
            required
          />

          <button
            type="submit"
            disabled={status === "sending"}
          >
            <FaPaperPlane />

            {status === "sending"
              ? "Sending..."
              : "Send Message"}
          </button>
        </motion.form>

      </div>
    </section>
  );
}