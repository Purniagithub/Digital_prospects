import React from "react";
import { User, Code, Users, TrendingUp } from "lucide-react";

const HiringProcess = () => {
  const steps = [
    {
      icon: <User className="text-blue-600 w-8 h-8" />,
      title: "Send Inquiry",
      text: "Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry.",
    },
    {
      icon: <Code className="text-blue-600 w-8 h-8" />,
      title: "Select Developers",
      text: "Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry.",
    },
    {
      icon: <Users className="text-blue-600 w-8 h-8" />,
      title: "Sign Contract",
      text: "Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry.",
    },
    {
      icon: <TrendingUp className="text-blue-600 w-8 h-8" />,
      title: "Start Work",
      text: "Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry.",
    },
  ];

  return (
    <section className="font-sans py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-green-50 to-red-100 relative">
      {/* Dotted background design moved to the right */}
      <div
  className="absolute top-0 right-0 
  w-20 h-20 rounded-full 
  bg-[radial-gradient(circle,_#FF92A5_1px,_transparent_4px)] 
  [background-size:14px_14px] 
  opacity-60 mr-48 mt-40"
></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Our Hiring Process
          </h2>
          <p className="mt-4 text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Take A Look At Our Simple And Straightforward Process To Hire
            Software Developers From ValueCoders.
          </p>
        </div>

        {/* Steps Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center relative"
            >
              {/* Icon Container with Number */}
              <div className="relative flex items-center justify-center mb-6">
                {/* Outer green circle */}
                <div className="w-30 h-30 rounded-full border-2 border-green-400 flex items-center justify-center relative">
                  {/* Inner icon container */}
                  <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-lg relative">
                    {step.icon}
                  </div>
                </div>
                {/* Red number circle */}
                <div className="absolute -top-2 -right-2 w-10 h-10 bg-pink-500 text-white font-bold text-sm rounded-full flex items-center justify-center">
                  {index + 1}
                </div>
              </div>

              {/* Step Title */}
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {step.title}
              </h3>

              {/* Step Description */}
              <p className="text-gray-600 text-base">{step.text}</p>

              {/* Arrow after each step (not on the last one) */}
            {/* Arrow after each step (not on the last one) */}
{index < steps.length - 1 && (
  <div
    className="hidden lg:flex absolute top-1/4 left-[calc(100%+1.5rem)] transform -translate-y-1/2 items-center"
    style={{ width: "40px" }} // consistent spacing
  >
    {/* Horizontal line */}
    <div className="flex-1 h-[2px] bg-gray-300"></div>
    {/* Arrowhead */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 6 10"
      className="w-3 h-3 text-gray-400"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 1l4 4-4 4" />
    </svg>
  </div>
)}

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HiringProcess;
