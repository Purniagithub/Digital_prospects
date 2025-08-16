import React from "react";
import { Menu } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-green-500 text-white p-2 rounded-full">
            ⚡
          </div>
          <span className="text-xl font-bold text-gray-800">Logoipsum</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <li className="hover:text-green-600 cursor-pointer">Software Team ▾</li>
          <li className="hover:text-green-600 cursor-pointer">Services</li>
          <li className="hover:text-green-600 cursor-pointer">Technologies</li>
          <li className="hover:text-green-600 cursor-pointer">Resources</li>
          <li className="hover:text-green-600 cursor-pointer">Company</li>
        </ul>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a
            href="#"
            className="border-2 border-green-500 text-green-600 px-5 py-2 rounded-md font-medium hover:bg-green-500 hover:text-white transition flex items-center gap-1"
          >
            Get In Touch ↗
          </a>
        </div>

        {/* Mobile Menu Icon */}
        <button className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100">
          <Menu size={24} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
