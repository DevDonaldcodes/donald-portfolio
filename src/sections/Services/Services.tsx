import "./Services.css";
import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaServer,
  FaMobileAlt,
  FaPalette,
} from "react-icons/fa";

const services = [
  {
    icon: <FaLaptopCode />,
    title: "Frontend Development",
    description:
      "Building responsive, modern and user-friendly interfaces using React, TypeScript and modern CSS.",
  },
  {
    icon: <FaServer />,
    title: "Full Stack Applications",
    description:
      "Developing scalable web applications with React, Node.js, Firebase and REST APIs.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Responsive Websites",
    description:
      "Creating websites that look and perform great on desktops, tablets and mobile devices.",
  },
  {
    icon: <FaPalette />,
    title: "UI Implementation",
    description:
      "Turning designs into clean, interactive and accessible web experiences with attention to detail.",
  },
];

export default function Services() {
  return (
    <section className="services" id="services">
      <motion.div
        className="services-header"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="section-title">
          What I <span>Build</span>
        </h2>

        <p className="section-subtitle">
          Here are the types of web solutions I enjoy creating as I continue to
          grow as a software developer.
        </p>
      </motion.div>

      <div className="services-grid">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            className="service-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            viewport={{ once: true }}
          >
            <div className="service-icon">
              {service.icon}
            </div>

            <h3>{service.title}</h3>

            <p>{service.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}