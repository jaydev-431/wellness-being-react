// import "./styles/main.css";
import "./styles/main.css";

// import "./styles/main.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProblemSection from "./components/ProblemSection";
import DesignThinking from "./components/DesignThinking";
import SolutionSection from "./components/SolutionSection";
import PathSection from "./components/PathSection";
import EmergencySection from "./components/EmergencySection";
import Footer from "./components/Footer";
import QuickExit from "./components/QuickExit";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <ProblemSection />
      <DesignThinking />
      <SolutionSection />
      <PathSection />
      <EmergencySection />
      <Footer />
      <QuickExit />
    </>
  );
}

export default App;
