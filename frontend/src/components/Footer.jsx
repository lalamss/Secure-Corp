import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-column">
          <h2>🛡 SecureCorp</h2>
          <p>
            Enterprise cybersecurity solutions built for modern
            organizations.
          </p>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>
          <p>Home</p>
          <p>About</p>
          <p>Services</p>
          <p>Contact</p>
        </div>

        <div className="footer-column">
          <h3>Services</h3>
          <p>Vulnerability Assessment</p>
          <p>Penetration Testing</p>
          <p>Network Security</p>
          <p>AI Threat Detection</p>
        </div>

        <div className="footer-column">
          <h3>Contact</h3>
          <p>support@securecorp.com</p>
          <p>+91 98765 43210</p>
          <p>New Delhi, India</p>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 SecureCorp. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;