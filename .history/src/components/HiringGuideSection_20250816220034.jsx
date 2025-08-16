// components/HiringGuideSection.tsx
import { useState } from "react";
import { CheckCircle } from "lucide-react";

const sections = [
  "Benefits Of Hiring Developers",
  "Key Factors To Consider While Hiring",
  "Defining Your Project Requirements",
  "Choosing The Right Development Model",
  "Typical Challenges For Hiring Developers",
  "Hiring Freelancers Vs. Dedicated Developers",
  "Communication With Remote Developers",
];

export default function HiringGuideSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-10">
          User Guide To Hire Dedicated Software Developers
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Left Sidebar */}
          <div className="bg-white shadow-sm rounded-lg overflow-hidden col-span-1">
            {sections.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActive(idx)}
                className={`w-full text-left px-6 py-4 text-sm md:text-base border-b last:border-none transition 
                ${
                  active === idx
                    ? "bg-green-500 text-white font-semibold"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Right Content */}
          <div className="bg-white shadow-sm rounded-lg p-6 col-span-2">
            <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">
              {sections[active]}
            </h3>
            <p className="text-gray-600 text-sm md:text-base mb-6 leading-relaxed">
              Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting
              Industry. Lorem Ipsum Has Been The Industry's Standard Dummy Text
              Ever Since The 1500s, When An Unknown Printer Took A Galley Of
              Type And Scrambled It To Make A Type Specimen Book.
            </p>

            {/* Checklist */}
            <div className="grid sm:grid-cols-2 gap-y-4 gap-x-6 mb-6">
              {[
                "Client-Centric Approach",
                "Best-In-Class Project Management",
                "Global Quality Standards",
                "Time-Zone Compatibility",
                "Cutting-Edge Infrastructure",
                "Agile Adaptability",
              ].map((point, idx) => (
                <div key={idx} className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-800 text-sm md:text-base">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            {/* Image */}
            <div className="rounded-lg overflow-hidden">
              <img
                src="/developer-coding.jpg"
                alt="Developer coding"
                className="w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
