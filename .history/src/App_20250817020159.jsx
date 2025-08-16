import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import HireSection from "./components/HireSection";
import HireDevelopersSection from "./components/HireDevelopersSection";
import HiringProcess from "./components/HiringProcess";
import HiringGuideSection from "./components/HiringGuideSection";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";




function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <HeroSection />
      <HireSection />
      <HireDevelopersSection />
      <HiringProcess />
      <HiringGuideSection />
      <Testimonials />
            {/* Footer */}

    </div>
  );
}

export default App;
