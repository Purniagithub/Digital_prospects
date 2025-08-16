import React from "react";

const HireSection = () => {
  const technologies = [
    {
      title: "Backend Development",
      icon: "/img5.png",
      techList: [
        ".NET", "C/C++", "Django", "Firebase", "GoLang",
        "Symfony", "Laravel", "Node.js", "PHP", "Python",
        "Ruby on Rails", "Java"
      ],
      bg: "bg-blue-50",
      border: "border-b-blue-400"
    },
    {
      title: "Frontend Development",
      icon: "/img6.png",
      techList: [
        "React", "Vue.js", "Angular", "Next.js", "Svelte",
        "TypeScript", "JavaScript", "HTML", "CSS", "TailwindCSS"
      ],
      bg: "bg-yellow-50",
      border: "border-b-yellow-400"
    },
    {
      title: "Mobile Development",
      icon: "/img7.png",
      techList: [
        "React Native", "Flutter", "Swift", "Kotlin", "Java",
        "Ionic", "Xamarin"
      ],
      bg: "bg-purple-50",
      border: "border-b-purple-400"
    },
    {
      title: "Blockchain, AI/ML",
      icon: "/img8.png",
      techList: [
        "Solidity", "Ethereum", "TensorFlow", "PyTorch", "Keras",
        "Machine Learning", "Deep Learning", "Smart Contracts"
      ],
      bg: "bg-cyan-50",
      border: "border-b-cyan-400"
    },
    {
      title: "DevOps & Low-Code",
      icon: "/img9.png",
      techList: [
        "Docker", "Kubernetes", "Jenkins", "GitHub Actions",
        "Azure DevOps", "OutSystems", "Mendix"
      ],
      bg: "bg-lime-50",
      border: "border-b-lime-400"
    },
    {
      title: "E-commerce & CMS",
      icon: "/img10.png",
      techList: [
        "Shopify", "WooCommerce", "Magento", "WordPress",
        "Drupal", "Contentful", "Strapi"
      ],
      bg: "bg-rose-50",
      border: "border-b-rose-400"
    }
  ];

  return (
    <section className="w-full bg-gradient-to-b from-white via-pink-50 to-green-50 py-16 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-[400px] h-[500px] bg-[url('/img4.png')] bg-contain bg-no-repeat opacity-70"></div>
      <div className="absolute top-0 right-0 h-48 w-[260px] 
        bg-[radial-gradient(circle,_#d1d5db_1px,_transparent_2px)] 
        [background-size:16px_16px] rounded-full opacity-60"></div>

      {/* Section Title */}
      <div className="text-center max-w-3xl mx-auto mb-12 relative z-10">
        <h2 className="text-4xl font-bold text-gray-800">
          Why Hire Developers From Our Name
        </h2>
        <p className="text-gray-500 mt-3">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
        </p>
      </div>

      {/* Top Row */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-10 mb-14 relative z-10">
        {/* Left Images */}
        <div className="md:w-1/2 flex justify-center relative">
          <img src="/img3.png" alt="" className="absolute inset-0 w-full h-full object-contain opacity-40" />
          <img src="/img1.png" alt="Developer Illustration" className="max-w-sm relative z-10" />
        </div>

        {/* Right Content */}
        <div className="md:w-1/2 space-y-6">
          <div className="flex items-start gap-3">
            <span className="text-green-500 text-2xl">✔</span>
            <div>
              <h3 className="text-xl font-semibold">High Quality/Cost Ratio</h3>
              <p className="text-gray-600 text-sm">
                Hire Silicon Valley Caliber at Half the Cost
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-pink-400 text-2xl">✘</span>
            <div>
              <h3 className="text-xl font-semibold">100+ Skills Available</h3>
              <p className="text-gray-600 text-sm">
                Access
