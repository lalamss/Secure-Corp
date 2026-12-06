import "./DashboardPreview.css";
import { FaShieldAlt, FaBug, FaServer } from "react-icons/fa";

function DashboardPreview() {
  return (
    <section className="dashboard-preview">

      <h2>Live Security Dashboard</h2>

      <p>
        Monitor cyber threats in real time using our intelligent dashboard.
      </p>

      <div className="dashboard-grid">

        <div className="dashboard-card">
          <FaShieldAlt className="dashboard-icon" />
          <h3>Protected Systems</h3>
          <h1>128</h1>
        </div>

        <div className="dashboard-card">
          <FaBug className="dashboard-icon" />
          <h3>Threats Detected</h3>
          <h1>46</h1>
        </div>

        <div className="dashboard-card">
          <FaServer className="dashboard-icon" />
          <h3>Servers Online</h3>
          <h1>32</h1>
        </div>

      </div>

    </section>
  );
}

export default DashboardPreview;