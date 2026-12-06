import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 50px",
        background: "#0f172a",
        color: "white",
      }}
    >
      <h2>🛡️ SecureCorp</h2>

      <div style={{ display: "flex", gap: "25px" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          Home
        </Link>

        <Link to="/about" style={{ color: "white", textDecoration: "none" }}>
          About
        </Link>

        <Link
          to="/services"
          style={{ color: "white", textDecoration: "none" }}
        >
          Services
        </Link>

        <Link
          to="/contact"
          style={{ color: "white", textDecoration: "none" }}
        >
          Contact
        </Link>

        <Link
          to="/employee-login"
          style={{ color: "white", textDecoration: "none" }}
        >
          Employee Login
        </Link>

        <Link
          to="/admin-login"
          style={{ color: "white", textDecoration: "none" }}
        >
          Admin Login
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;