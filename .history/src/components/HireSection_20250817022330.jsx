import React from "react";

const HireSection = () => {
  const technologies = [
    {
      title: "Backend Development",
      icon: "/img 5.png",
      techList: [
        ".NET", "C/C++", "Django", "Firebase", "GoLang",
        "Symfony", "Laravel", "Node.js", "PHP", "Python",
        "Ruby on Rails", "Java"
      ],
      bg: "bg-blue-50",
      border: "border-b-blue-400",
    },
    {
      title: "Frontend Development",
      icon: "/img 6.png",
      techList: [
        "React", "Vue", "Angular", "Next.js", "Svelte",
        "Tailwind", "Bootstrap", "jQuery"
      ],
      bg: "bg-yellow-50",
      border: "border-b-yellow-400",
    },
    {
      title: "Mobile Development",
      icon: "/img 7.png",
      techList: [
        "Flutter", "React Native", "Kotlin", "Swift",
        "Ionic", "Xamarin"
      ],
      bg: "bg-purple-50",
      border: "border-b-purple-400",
    },
    {
      title: "Blockchain, AI/ML",
      icon: "/img 8.png",
      techList: [
        "Ethereum", "Solidity", "TensorFlow", "PyTorch",
        "OpenAI", "Keras"
      ],
      bg: "bg-cyan-50",
      border: "border-b-cyan-400",
    },
    {
      title: "DevOps & Low-Code",
      icon: "/img 9.png",
      techList: [
        "AWS", "Azure", "GCP", "Docker", "Kubernetes",
        "GitHub Actions", "PowerApps"
      ],
      bg: "bg-lime-50",
      border: "border-b-lime-400",
    },
    {
      title: "E-commerce & CMS",
      icon: "/img 10.png",
      techList: [
        "Shopify", "WooCommerce", "Magento", "WordPress",
        "Drupal", "Joomla"
      ],
      bg: "bg-rose-50",
      border: "border-b-rose-400",
    },
  ];

  return (
    <section className="relative bg-gradient-to-r from-pink-50 to-green-50 py-16 overflow-hidden">
      {/* Left Wave */}
      <div
        className="absolute top-0 left-0 w-[400px] h-[500px] 
        bg-[url('/img4.png')] bg-contain bg-no-repeat bg-left-top
        opacity-70"
      ></div>

      {/* Right Dotted Pattern */}
      <div
        className="absolute top-0 right-0 h-48 w-[260px] 
        bg-[radial-gradient(circle,_#d1d5db_1px,_transparent_2px)] 
        [background-size:16px_16px] rounded-full opacity-60"
      ></div>

      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-14 relative z-10">
        <h2 className="text-4xl font-bold text-gray-800">
          Why Hire Developers From Our Name
        </h2>
        <p className="text-gray-500 mt-3">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </p>
      </div>

      {/* Top Row */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-10 mb-20 relative z-10">
        {/* Left Image */}
        <div className="md:w-1/2 flex justify-center relative">
          <img
            src="/img 3.png"
            alt="background illustration"
            className="absolute inset-0 w-full h-full object-contain opacity-40"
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
              <span className="text-green-500 text-xl">✔</span>
              <h3 className="text-xl font-semibold">High Quality/Cost Ratio</h3>
            </div>
            <p className="text-gray-600 ml-8">
              Hire Silicon Valley caliber at half the cost.  
              <br />
              <span className="text-sm text-gray-500">
                Hire the top 1% developers who applied from 150+ countries.
              </span>
            </p>
          </div>

          <div>
            <div className="flex items-center gap-3">
              <span className="text-pink-400 text-xl">✘</span>
              <h3 className="text-xl font-semibold">100+ Skills Available</h3>
            </div>
            <p className="text-gray-600 ml-8">
              Wide range of skills to cover all your project needs.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
        {/* Left Content */}
        <div className="md:w-1/2 space-y-8">
          <div className="flex items-start gap-3">
            <span className="text-green-500 text-2xl leading-none">✔</span>
            <div>
              <h3 className="text-xl font-semibold">Rigorous Vetting</h3>
              <p className="text-gray-600 mt-1">
                5+ hours of tests and interviews.  
                <br />
                <span className="text-sm text-gray-500">
                  Only the top 1% developers make it through.
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-pink-400 text-2xl leading-none">✘</span>
            <div>
              <h3 className="text-xl font-semibold">Seniority Tests</h3>
              <p className="text-gray-600 mt-1">
                Developers are evaluated for experience and leadership skills.
              </p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 relative flex justify-center items-center">
          <img
            src="/img2.png"
            alt="Developer Illustration"
            className="w-[400px] lg:w-[500px] object-contain relative z-10"
          />
          <img
            src="/img 4.png"
            alt="Decorative"
            className="absolute right-0 top-1/3 w-[60px] lg:w-[70px] opacity-60"
          />
        </div>
      </div>

      {/* Tech Grid */}
      <div className="text-center mt-16 mb-12 relative z-10">
        <h2 className="text-3xl font-bold text-gray-800">
          Our Diverse Technology Competency
        </h2>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto relative z-10">
        {technologies.map((tech, index) => (
          <div
            key={index}
            className={`p-6 ${tech.bg} border-2 ${tech.border} shadow-md rounded-lg`}
          >
            <img src={tech.icon} alt={tech.title} className="w-10 h-10 mb-4" />
            <h3 className="font-semibold text-gray-800 mb-3">{tech.title}</h3>
            <div className="flex flex-wrap gap-2 text-gray-700 text-sm">
              {tech.techList.map((t, i) => (
                <span key={i} className="px-2 py-1 bg-white rounded-md shadow-sm">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HireSection;
