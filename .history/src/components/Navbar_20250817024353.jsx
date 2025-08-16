import React from "react";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-10 py-5 shadow-sm bg-white relative z-20">
       <section className="relative w-full bg-gradient-to-r from-green-50 to-pink-50 overflow-hidden"></section>
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
          <span className="text-white font-bold text-lg">⚡</span>
        </div>
        <h1 className="text-xl font-bold">Logoipsum</h1>
      </div>

      {/* Menu */}
      <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
        <li className="cursor-pointer hover:text-green-500">Software Team</li>
        <li className="cursor-pointer hover:text-green-500">Services</li>
        <li className="cursor-pointer hover:text-green-500">Technologies</li>
        <li className="cursor-pointer hover:text-green-500">Resources</li>
        <li className="cursor-pointer hover:text-green-500">Company</li>
      </ul>

      {/* Button */}
      <a
        href="#"
        className="border border-green-500 text-green-500 px-5 py-2 rounded-md font-medium hover:bg-green-500 hover:text-white transition flex items-center gap-1"
      >
        Get In Touch <span>↗</span>
      </a>
      </div>
    </nav>
  );
};

export default Navbar;
