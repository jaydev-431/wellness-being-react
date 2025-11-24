export default function PathSection() {
  return (
    <section id="path" className="path-section">
      <div className="container">
        <h2>Choose Your Path to Healing</h2>

        <p className="section-subtitle">
          Select the role that best describes you to access personalized resources and support tailored to your needs.
        </p>

        <div className="path-cards">

          <div className="path-card">
            <div className="path-header">
              <h3>Survivor/Victim</h3>
              <i className="fas fa-user"></i>
            </div>
            <p>Access legal guidance, safety resources, emotional support, and connect with counselors.</p>
            <ul className="path-features">
              <li><i className="fas fa-check"></i> Legal rights information</li>
              <li><i className="fas fa-check"></i> Safety planning tools</li>
              <li><i className="fas fa-check"></i> 24/7 support access</li>
              <li><i className="fas fa-check"></i> Progress tracking</li>
            </ul>
            <a className="btn btn-primary">Get Support Now</a>
          </div>

          <div className="path-card">
            <div className="path-header">
              <h3>Counselor</h3>
              <i className="fas fa-hands-helping"></i>
            </div>
            <p>Provide emotional support, monitor survivor progress, and offer mental health resources.</p>
            <ul className="path-features">
              <li><i className="fas fa-check"></i> Client management tools</li>
              <li><i className="fas fa-check"></i> Secure communication</li>
              <li><i className="fas fa-check"></i> Resource library access</li>
              <li><i className="fas fa-check"></i> Progress monitoring</li>
            </ul>
            <a className="btn btn-secondary">Start Helping</a>
          </div>

          <div className="path-card">
            <div className="path-header">
              <h3>Legal Advisor</h3>
              <i className="fas fa-balance-scale"></i>
            </div>
            <p>Offer legal guidance, update resources, and assist survivors safely.</p>
            <ul className="path-features">
              <li><i className="fas fa-check"></i> Legal consultation tools</li>
              <li><i className="fas fa-check"></i> Document management</li>
              <li><i className="fas fa-check"></i> Case tracking system</li>
              <li><i className="fas fa-check"></i> Resource updates</li>
            </ul>
            <a className="btn btn-primary">Provide Legal Aid</a>
          </div>

        </div>
      </div>
    </section>
  );
}
