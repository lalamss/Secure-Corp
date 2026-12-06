import "./dashboard.css";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/employee-login");
    }
  }, [navigate]);

  const employee = JSON.parse(localStorage.getItem("employee"));

  const threats = [
    {
      type: "Malware",
      severity: "High",
      status: "Blocked",
    },
    {
      type: "SQL Injection",
      severity: "Medium",
      status: "Investigating",
    },
    {
      type: "Phishing",
      severity: "Critical",
      status: "Blocked",
    },
    {
      type: "Brute Force",
      severity: "High",
      status: "Detected",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("employee");

    navigate("/employee-login");
  };

  return (
    <div className="dashboard">

      {/* Header */}

      <div className="dashboard-header">
        <div>
          <h1>🛡 SecureCorp Dashboard</h1>

          <p>
            Welcome back, {employee?.name} 👋
          </p>

        </div>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

      {/* Statistics */}

      <div className="stats-grid">

        <div className="stat-card">
          <h2>128</h2>
          <p>Protected Systems</p>
        </div>

        <div className="stat-card">
          <h2>46</h2>
          <p>Threats Detected</p>
        </div>

        <div className="stat-card">
          <h2>32</h2>
          <p>Servers Online</p>
        </div>

        <div className="stat-card">
          <h2>99.9%</h2>
          <p>AI Accuracy</p>
        </div>

      </div>

      {/* Threat Table */}

      <div className="table-section">

        <h2>Recent Threats</h2>

        <table>

          <thead>
            <tr>
              <th>Threat</th>
              <th>Severity</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {threats.map((item, index) => (
              <tr key={index}>
                <td>{item.type}</td>
                <td>{item.severity}</td>
                <td>{item.status}</td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* Network */}

      <div className="network-card">

        <h2>Network Status</h2>

        <div className="progress">
          <div className="progress-bar"></div>
        </div>

        <p>99% Secure</p>

      </div>

      {/* Activity */}

      <div className="activity">

        <h2>Recent Activity</h2>

        <ul>
          <li>✅ Employee Login Successful</li>
          <li>✅ Malware Scan Completed</li>
          <li>✅ Firewall Updated</li>
          <li>✅ Backup Completed</li>
          <li>✅ AI Threat Detection Active</li>
        </ul>

      </div>

    </div>
  );
}

export default Dashboard;