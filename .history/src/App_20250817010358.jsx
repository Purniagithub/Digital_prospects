import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import HireSection from "./components/HireSection";
import HireDevelopersSection from "./components/HireDevelopersSection";
import HiringProcess from "./components/HiringProcess";
import HiringGuideSection from "./components/HiringGuideSection";
import Testimonials from "./components/Testimonials";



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

    </div>
  );
}

export default App;
