import "../styles/employeeLogin.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function EmployeeLogin() {
  const navigate = useNavigate();

  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const response = await api.post("/login", {
        employeeId,
        password,
      });

      if (response.data.success) {
        // Save JWT Token
        localStorage.setItem("token", response.data.token);

        // Save Employee Details
        localStorage.setItem(
          "employee",
          JSON.stringify(response.data.employee)
        );

        alert(response.data.message);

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

      console.error(error);
    }
  };

  return (
    <div className="employee-login">
      <div className="login-card">
        <h1>🛡 SecureCorp</h1>

        <p>Employee Portal</p>

        <div className="input-group">
          <input
            type="text"
            placeholder="Employee ID"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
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

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>

        <div className="extra">
          <label>
            <input type="checkbox" /> Remember
          </label>

          <a href="#">Forgot Password?</a>
        </div>
      </div>
    </div>
  );
}

export default EmployeeLogin;