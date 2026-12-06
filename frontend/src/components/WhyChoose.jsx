import "./WhyChoose.css";
import { FaUserShield, FaClock, FaChartLine } from "react-icons/fa";

function WhyChoose() {
  return (
    <section className="why">
      <h2>Why Choose SecureCorp?</h2>

      <div className="why-grid">

        <div className="why-card">
          <FaUserShield className="why-icon" />
          <h3>Expert Security Team</h3>
          <p>
            Certified cybersecurity professionals with years of experience.
          </p>
        </div>

        <div className="why-card">
          <FaClock className="why-icon" />
          <h3>24/7 Monitoring</h3>
          <p>
            Continuous monitoring to detect threats before they become attacks.
          </p>
        </div>

        <div className="why-card">
          <FaChartLine className="why-icon" />
          <h3>Real-Time Analytics</h3>
          <p>
            Interactive dashboards with AI-powered threat intelligence.
          </p>
        </div>

      </div>
    </section>
  );
}

export default WhyChoose;