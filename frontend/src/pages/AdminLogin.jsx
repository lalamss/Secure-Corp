import "../styles/employeeLogin.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AdminLogin() {
  const navigate = useNavigate();

  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const response = await api.post("/admin-login", {
        adminId,
        password,
      });

      if (response.data.success) {
        localStorage.setItem("token", response.data.token);

        localStorage.setItem(
          "admin",
          JSON.stringify(response.data.admin)
        );

        alert("Admin Login Successful");

        navigate("/dashboard");
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Unable to connect to server");
      }
    }
  };

  return (
    <div className="employee-login">
      <div className="login-card">

        <h1>🛡 SecureCorp</h1>

        <p>Administrator Portal</p>

        <div className="input-group">
          <input
            type="text"
            placeholder="Admin ID"
            value={adminId}
            onChange={(e) => setAdminId(e.target.value)}
          />
        </div>

        <div className="input-group">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          className="login-btn"
          onClick={handleLogin}
        >
          Admin Login
        </button>

      </div>
    </div>
  );
}

export default AdminLogin;