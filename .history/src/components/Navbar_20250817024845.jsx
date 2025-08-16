import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-sm flex items-center justify-between px-8 md:px-12 py-4 relative z-30">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
          <span className="text-white font-bold text-lg">⚡</span>
        </div>
        <h1 className="text-xl font-bold text-gray-800">Logoipsum</h1>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium text-[15px]">
        <li className="cursor-pointer hover:text-green-500 transition">Software Team</li>
        <li className="cursor-pointer hover:text-green-500 transition">Services</li>
        <li className="cursor-pointer hover:text-green-500 transition">Technologies</li>
        <li className="cursor-pointer hover:text-green-500 transition">Resources</li>
        <li className="cursor-pointer hover:text-green-500 transition">Company</li>
      </ul>

      {/* Button */}
      <a
        href="#"
        className="hidden md:flex border border-green-500 text-green-500 px-5 py-2 rounded-md font-medium hover:bg-green-500 hover:text-white transition items-center gap-1"
      >
        Get In Touch <span>↗</span>
      </a>

      {/* Mobile Menu Toggle */}
      <button
        className="md:hidden text-2xl text-gray-700"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <FiX /> : <FiMenu />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md py-6 px-8 flex flex-col gap-4">
          <a href="#" className="text-gray-700 hover:text-green-500">Software Team</a>
          <a href="#" className="text-gray-700 hover:text-green-500">Services</a>
          <a href="#" className="text-gray-700 hover:text-green-500">Technologies</a>
          <a href="#" className="text-gray-700 hover:text-green-500">Resources</a>
          <a href="#" className="text-gray-700 hover:text-green-500">Company</a>
          <a
            href="#"
            className="border border-green-500 text-green-500 px-5 py-2 rounded-md font-medium hover:bg-green-500 hover:text-white transition text-center"
          >
            Get In Touch ↗
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
