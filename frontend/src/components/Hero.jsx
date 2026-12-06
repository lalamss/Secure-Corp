import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay">
        <div className="hero-content">

          <span className="badge">🛡 Enterprise Cyber Security Platform</span>

          <h1>
            Protect Your Digital Infrastructure
          </h1>

          <p>
            SecureCorp provides vulnerability assessment,
            penetration testing, malware analysis, and
            enterprise security monitoring from one platform.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Start Assessment
            </button>

            <button className="secondary-btn">
              Learn More
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;