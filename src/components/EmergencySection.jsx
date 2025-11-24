export default function EmergencySection() {
  return (
    <section id="emergency" className="emergency-section">
      <div className="container">
        <h2>Emergency Resources</h2>
        <p className="section-subtitle">Immediate help is available 24/7.</p>

        <div className="emergency-cards">

          <div className="emergency-card">
            <div className="emergency-icon"><i className="fas fa-phone"></i></div>
            <h3>National Hotline</h3>
            <p>24/7 confidential support</p>
            <a href="tel:1-800-799-7233" className="btn btn-emergency">Call Now</a>
          </div>

          <div className="emergency-card">
            <div className="emergency-icon"><i className="fas fa-comments"></i></div>
            <h3>Crisis Chat</h3>
            <p>Live text support available</p>
            <a className="btn btn-emergency">Start Chat</a>
          </div>

          <div className="emergency-card">
            <div className="emergency-icon"><i className="fas fa-home"></i></div>
            <h3>Local Shelters</h3>
            <p>Find nearby safe spaces</p>
            <a className="btn btn-emergency">Find Shelters</a>
          </div>

          <div className="emergency-card">
            <div className="emergency-icon"><i className="fas fa-shield-alt"></i></div>
            <h3>Safety Planning</h3>
            <p>Create your safety plan</p>
            <a className="btn btn-emergency">Start Planning</a>
          </div>

        </div>
      </div>
    </section>
  );
}
