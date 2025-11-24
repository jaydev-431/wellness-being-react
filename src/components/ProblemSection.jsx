export default function ProblemSection() {
  return (
    <section id="problem" className="problem-section">
      <div className="container">
        <h2>Problem Identification & Understanding</h2>

        <div className="problem-cards">

          <div className="problem-card">
            <div className="card-icon"><i className="fas fa-users"></i></div>
            <h3>Widespread Issue</h3>
            <p>Domestic violence affects all genders.</p>
          </div>

          <div className="problem-card">
            <div className="card-icon"><i className="fas fa-universal-access"></i></div>
            <h3>Accessibility Challenges</h3>
            <p>Victims often can't access legal help.</p>
          </div>

          <div className="problem-card">
            <div className="card-icon"><i className="fas fa-exclamation-triangle"></i></div>
            <h3>Barriers to Seeking Help</h3>
            <p>Fear and stigma stop victims from reaching out.</p>
          </div>

        </div>
      </div>
    </section>
  );
}
