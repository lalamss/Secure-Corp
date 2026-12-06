import "./Services.css";
import {
  FaShieldAlt,
  FaBug,
  FaNetworkWired,
  FaLock,
  FaMobileAlt,
  FaRobot,
} from "react-icons/fa";

const services = [
  {
    icon: <FaShieldAlt />,
    title: "Vulnerability Assessment",
    desc: "Identify weaknesses across enterprise infrastructure.",
  },
  {
    icon: <FaBug />,
    title: "Penetration Testing",
    desc: "Simulate real-world attacks to evaluate defenses.",
  },
  {
    icon: <FaNetworkWired />,
    title: "Network Security",
    desc: "Monitor and secure enterprise networks.",
  },
  {
    icon: <FaLock />,
    title: "Password Security",
    desc: "Audit password strength and authentication.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Mobile Security",
    desc: "Assess Android and iOS applications.",
  },
  {
    icon: <FaRobot />,
    title: "AI Threat Detection",
    desc: "Use AI to detect suspicious cyber activities.",
  },
];

function Services() {
  return (
    <section className="services">
      <h2>Our Cybersecurity Services</h2>

      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;