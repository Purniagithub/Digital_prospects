// src/components/HireDevelopersSection.jsx
export default function HireDevelopersSection() {
  const reasons = [
    "English Speaking Programmers",
    "Flexible Work Hours",
    "Rapid Onboarding Process",
    "Expertise In Top Technologies",
    "Reliable Partner Credentials",
  ];

  const features = [
    "Client-Centric Approach",
    "Global Quality Standards",
    "Cutting-Edge Infrastructure",
    "Best-in-Class Project Management",
    "Time-Zone Compatibility",
    "Agile Adaptability",
  ];

  return (
    <section className="w-full bg-gradient-to-b from-white via-pink-50 to-green-50">
        <div className="max-w-7xl mx-auto px-6 py-16">
    <section className="w-full">
      {/* Top Section with Silhouette Background */}
      <div
  className="relative text-white py-20 px-6 md:px-20"
  style={{
    backgroundColor: "#0a0f2d",
  }}
>
  {/* Blue overlay */}
  <div className="absolute inset-0 bg-[#0a0f2d]/85 z-0"></div>

  <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center z-10">
    {/* Left Side - Heading + Image */}
    <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
      <h2 className="text-3xl md:text-4xl font-bold leading-snug">
        Why Hire Software Developers <br /> In India?
      </h2>
      <img
        src="/img-12.png"
        alt="Developer Illustration"
        className="max-w-sm w-full h-auto object-contain"
      />
    </div>

    {/* Right Side - Content List */}
    <div>
      <ul className="space-y-5">
        {reasons.map((reason, idx) => (
          <li
            key={idx}
            className="flex items-center justify-between border-b border-white/20 pb-2 hover:text-green-400 transition-colors cursor-pointer"
          >
            <span>{reason}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 7l-10 10m0-10h10v10"
              />
            </svg>
          </li>
        ))}
      </ul>
    </div>
  </div>
</div>

      {/* Bottom Section */}
      <div className="bg-gradient-to-r from-white to-pink-100 py-20 px-6 md:px-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left Illustration - no blur */}
          <div className="flex justify-center">
            <img
              src="/img-13.png" // renamed for no spaces
              alt="Developer Illustration"
              className="max-w-xs md:max-w-sm object-contain"
            />
          </div>

          {/* Right Text */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Top Companies Trust ValueCoders For Hiring Software Developers
            </h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of type
              and scrambled it to make a type specimen book.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center space-x-3">
                  <img
                    src="/img-14.png" // renamed for no spaces
                    alt="Checkmark"
                    className="w-5 h-5"
                  />
                  <span className="text-gray-800">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>
    </section>
  );
}
