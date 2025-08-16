import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import HireSection from "./components/HireSection";
import HireDevelopersSection from "./components/HireDevelopersSection";
import HiringProcess from "./components/HiringProcess";
import HiringGuideSection from "./components/HiringGuideSection";


function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <HeroSection />
      <HireSection />
      <HireDevelopersSection />
      <HiringProcess />
      <HiringGuideSection />

    </div>
  );
}

export default App;
