export default function Navbar() {
  return (
    <header>
      <nav className="navbar">
        <div className="container nav-container">
          <div className="nav-logo">
            <a href="#home"><i className="fas fa-hands-helping"></i> WellnessBridge</a>
          </div>

          <div className="nav-menu" id="nav-menu">
            <a href="#home" className="nav-link">Home</a>
            <a href="#problem" className="nav-link">The Problem</a>
            <a href="#solution" className="nav-link">Our Solution</a>
            <a href="#path" className="nav-link">Get Help</a>
            <a href="#emergency" className="nav-link">Emergency</a>
          </div>

          <div className="hamburger" id="hamburger">
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div>
      </nav>
    </header>
  );
}
