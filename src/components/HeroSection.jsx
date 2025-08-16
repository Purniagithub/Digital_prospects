import React from "react";

const HeroSection = () => {
  return (
    <section className="relative w-full bg-gradient-to-r from-green-50 to-pink-50 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-[radial-gradient(circle,_#93e5a8_1px,_transparent_1px)] [background-size:16px_16px] opacity-40"></div>
      <div className="absolute bottom-10 left-5 w-4 h-4 bg-green-300 rounded-full"></div>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-pink-300 rounded-full blur-[180px] opacity-70 pointer-events-none"></div>

      {/* Content Wrapper */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 md:px-10 py-16 relative z-10">
        
        {/* Left Side */}
        <div className="md:w-1/2 space-y-6">
          <div className="flex items-center gap-3">
            <h2 className="text-green-500 font-semibold text-lg tracking-wider uppercase">
              Hire Dedicated
            </h2>
            <div className="h-[2px] w-20 bg-green-500"></div>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-800">
            DEVELOPERS
          </h1>
          <p className="text-gray-600 text-lg font-medium">
            Top 1% Pre-Vetted, In-House & Dedicated Software Programmers
          </p>
          <p className="text-gray-500 max-w-lg leading-relaxed">
            Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting
            Industry. Lorem Ipsum Has Been The Industry's Standard Dummy Text
            Ever Since The 1500s, When An Unknown Printer Took A Galley Of Type
            And Scrambled.
          </p>

          <div className="flex gap-4 flex-wrap">
            <button className="bg-pink-400 text-white px-6 py-3 rounded-md hover:bg-pink-500 transition font-medium flex items-center gap-1">
              View More <span>↗</span>
            </button>
            <button className="border border-green-500 text-green-500 px-6 py-3 rounded-md hover:bg-green-500 hover:text-white transition font-medium flex items-center gap-1">
              Get In Touch <span>↗</span>
            </button>
          </div>
        </div>

        {/* Right Side Form */}
        <div className="md:w-1/2 mt-10 md:mt-0">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-green-50 p-4">
              <h3 className="text-xl font-bold">Create Your Team</h3>
              <p className="text-gray-500 text-sm">
                Lorem Ipsum Is Simply Dummy Text Of The Printing
              </p>
            </div>

            <form className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Enter Your Name"
                  className="border p-3 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className="border p-3 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Enter Your Number"
                  className="border p-3 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                <input
                  type="text"
                  placeholder="Enter Your Country"
                  className="border p-3 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>
              <textarea
                placeholder="Enter Your Project Brief"
                className="border p-3 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-green-400"
                rows="4"
              ></textarea>
              <button
                type="submit"
                className="bg-pink-400 text-white w-full py-3 rounded-md hover:bg-pink-500 transition font-medium flex items-center justify-center gap-1"
              >
                Hire Software Developer <span>↗</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
