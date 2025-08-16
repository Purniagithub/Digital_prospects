import React from "react";

const HireSection = () => {

    const technologies = [
        {
          title: "Backend Development",
          icon: "/img 5.png", // replace with your icon path
          techList: [
            ".NET", "C/C++", "DJANGO", "Firebase", "GOLANG",
            "SYMFONY", "LARAVEL", "NODE", "PHP", "PYTHON",
            "RUBY ON RAILS", "JAVA"
          ],
          bg: "bg-blue-50",
          border: "border-b-blue-400"
        },
        {
          title: "Frontend Development",
          icon: "/img 6.png",
          techList: [
            ".NET", "C/C++", "DJANGO", "Firebase", "GOLANG",
            "SYMFONY", "LARAVEL", "NODE", "PHP", "PYTHON",
            "RUBY ON RAILS", "JAVA"
          ],
          bg: "bg-yellow-50",
          border: "border-b-yellow-400"
        },
        {
          title: "Mobile Development",
          icon: "/img 7.png",
          techList: [
            ".NET", "C/C++", "DJANGO", "Firebase", "GOLANG",
            "SYMFONY", "LARAVEL", "NODE", "PHP", "PYTHON",
            "RUBY ON RAILS", "JAVA"
          ],
          bg: "bg-purple-50",
          border: "border-b-purple-400"
        },
        {
          title: "Blockchain, AI/ML",
          icon: "/img 8.png",
          techList: [
            ".NET", "C/C++", "DJANGO", "Firebase", "GOLANG",
            "SYMFONY", "LARAVEL", "NODE", "PHP", "PYTHON",
            "RUBY ON RAILS", "JAVA"
          ],
          bg: "bg-cyan-50",
          border: "border-b-cyan-400"
        },
        {
          title: "DevOps & Low-Code",
          icon: "/img 9.png",
          techList: [
            ".NET", "C/C++", "DJANGO", "Firebase", "GOLANG",
            "SYMFONY", "LARAVEL", "NODE", "PHP", "PYTHON",
            "RUBY ON RAILS", "JAVA"
          ],
          bg: "bg-lime-50",
          border: "border-b-lime-400"
        },
        {
          title: "E-commerce & CMS",
          icon: "/img 10.png",
          techList: [
            ".NET", "C/C++", "DJANGO", "Firebase", "GOLANG",
            "SYMFONY", "LARAVEL", "NODE", "PHP", "PYTHON",
            "RUBY ON RAILS", "JAVA"
          ],
          bg: "bg-rose-50",
          border: "border-b-rose-400"
        }
      ];

  return (
    <section className="relative w-full bg-gradient-to-r from-pink-50 to-green-50 py-14 ">
      {/* Left Wave Lines */}
      <div
  className="absolute top-0 left-0 w-[400px] h-[500px] 
  bg-[url('/img4.png')] bg-contain bg-no-repeat bg-left-top
  opacity-70"
></div>

      {/* Right Dotted Pattern */}
      <div
        className="absolute top-0 right-0 h-48 w-[260px] 
        bg-[radial-gradient(circle,_#d1d5db_1px,_transparent_2px)] 
        [background-size:16px_16px] rounded-full opacity-80"
      ></div>


      {/* Title & Subtitle */}
      <div className="text-center max-w-3xl mx-auto mb-12 relative z-10">
        <h2 className="text-4xl font-bold text-gray-800">
          Why Hire Developers From Our Name
        </h2>
        <p className="text-gray-500 mt-3">
          Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. 
          Lorem Ipsum Has Been The Industry's Standard Dummy Text Ever Since
        </p>
      </div>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 md:px-10 py-16 relative z-10">

      {/* Top Row */}
      <div className="flex flex-col md:flex-row bg-gradient-to-r from-pink-50 to-green-50 items-center justify-center gap-10 mb-14 relative z-10">
        {/* Left Image */}
        <div className="md:w-1/2 flex justify-center relative">
          <img
            src="/img 3.png"
            alt=""
            className="absolute inset-0 w-full h-full object-contain opacity-50 pointer-events-none"
          />
          <img
            src="/img 1.png"
            alt="Developer Illustration"
            className="max-w-sm relative z-10"
          />
        </div>

        {/* Right Content */}
        <div className="md:w-1/2 space-y-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-green-500 text-xl ml-10">✔</span>
              <h3 className="text-xl font-semibold">High Quality/Cost Ratio</h3>
            </div>
            <p className="text-gray-600 ml-10">
              Hire Silicon Valley Caliber At Half The Cost  
              <br />
              <span className="text-sm text-gray-500">
                Hire The Top 1% Of 1.5 Million+ Developers From 150+ Countries Who Have Applied To Turing.
              </span>
            </p>
          </div>

          <div>
            <div className="flex items-center gap-3 mr-16">
              <span className="text-pink-400 text-xl ml-10">✘</span>
              <h3 className="text-xl font-semibold">100+ Skills Available</h3>
            </div>
            <p className="text-gray-600 ml-10">
              Hire The Top 1% Of 1.5 Million+ Developers From 150+ Countries Who Have Applied To Turing.
            </p>
          </div>
        </div>
      </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 md:px-10 py-16 relative z-10">

      {/* Bottom Row */}
      <div className="flex flex-col md:flex-row bg-gradient-to-r from-pink-50 to-green items-center justify-between gap-10 relative z-10">
        {/* Left Content */}
        <div className="md:w-1/2 space-y-8">
          {/* Rigorous Vetting */}
          <div className="flex items-start gap-3 ml-20">
            <span className="text-green-500 text-2xl leading-none">✔</span>
            <div>
              <h3 className="text-xl font-semibold">Rigorous Vetting</h3>
              <p className="text-gray-600 mt-1">
                5+ Hours Of Tests And Interviews  
                <br />
                <span className="text-sm text-gray-500">
                  Hire The Top 1% Of 1.5 Million+ Developers From 150+ Countries Who Have Applied To Turing.
                </span>
              </p>
            </div>
          </div>

          {/* Seniority Tests */}
          <div className="flex items-start gap-3 ml-20">
            <span className="text-pink-400 text-2xl leading-none">✘</span>
            <div>
              <h3 className="text-xl font-semibold">Seniority Tests</h3>
              <p className="text-gray-600 mt-1">
                Hire The Top 1% Of 1.5 Million+ Developers From 150+ Countries Who Have Applied To Turing.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side Images */}
        <div className="md:w-1/2 relative flex justify-center items-center">
          <img
            src="/img2.png"
            alt="Developer Illustration"
            className="w-[700px] lg:w-[500px] object-contain relative z-10"
          />
          <img
            src="/img 4.png"
            alt="Background Decorative"
            className="absolute right-0 top-1/3 -translate-y-1/2 w-[40px] lg:w-[70px] object-contain opacity-60 z-0 mr-2 mb-40"
          />
        </div>
      </div>
      </div>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 md:px-10 py-16 relative z-10">
      <img
            src="/img 11.png"
            alt="Developer Illustration"
            className="left-0 top-1/3 -translate-y-1/5 w-[60px] lg:w-[70px] object-contain opacity-60 max-w-sm relative z-0"
          />
      
          
      <div className="text-center justify-center mb-12">
     
        <h2 className="text-3xl font-bold text-gray-800">
          Our Diverse Technology Competency
        </h2>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. 
          Lorem Ipsum Has Been The Industry's Standard Dummy Text Ever Since
        </p>
      </div>
      </div>
      
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {technologies.map((tech, index) => (
          <div
            key={index}
            className={`p-6 ${tech.bg} border-2 ${tech.border} shadow-md`}
          >
            <img src={tech.icon} alt={tech.title} className="w-10 h-10 mb-4" />
            <h3 className="font-semibold text-gray-800 mb-3">{tech.title}</h3>
            <div className="flex flex-wrap gap-2 text-gray-700 text-sm">
              {tech.techList.map((t, i) => (
                <span key={i}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
     
      
    
    </section>
  );
};

export default HireSection;
