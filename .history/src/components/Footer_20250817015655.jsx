import { FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { FiPhone, FiMail } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Logo & About */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-black font-bold">
              ⚡
            </div>
            <h2 className="text-xl font-bold text-white">Logoipsum</h2>
          </div>
          <p className="text-sm leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
          </p>
          <div className="flex gap-4 mt-6">
            <a href="#" className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center hover:scale-110 transition">
              <FaFacebookF className="text-black" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center hover:scale-110 transition">
              <FaTwitter className="text-black" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center hover:scale-110 transition">
              <FaLinkedinIn className="text-black" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center hover:scale-110 transition">
              <FaYoutube className="text-black" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-3">
            <li><a href="#" className="hover:text-green-500">Software Team</a></li>
            <li><a href="#" className="hover:text-green-500">Technologies</a></li>
            <li><a href="#" className="hover:text-green-500">Resources</a></li>
            <li><a href="#" className="hover:text-green-500">Company</a></li>
            <li><a href="#" className="hover:text-green-500">Contact us</a></li>
            <li><a href="#" className="hover:text-green-500">FAQ</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Services</h3>
          <ul className="space-y-3">
            <li><a href="#" className="hover:text-green-500">Dedicated Development</a></li>
            <li><a href="#" className="hover:text-green-500">Staff Augmentation Services</a></li>
            <li><a href="#" className="hover:text-green-500">Software Development</a></li>
            <li><a href="#" className="hover:text-green-500">Development Center</a></li>
          </ul>
        </div>

        {/* Contact Us */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <FaLocationDot className="text-green-500 mt-1" />
              Envato, Level 13, 2 Elizabeth <br /> Victoria 3000 India
            </li>
            <li className="flex items-center gap-3">
              <FiPhone className="text-green-500" /> +91 861 944 1176
            </li>
            <li className="flex items-center gap-3">
              <FiMail className="text-green-500" /> ezyoga@gmail.com
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-green-500 text-black text-center py-3 text-sm font-medium">
        logoname. 2023. All rights reserved
      </div>
    </footer>
  );
}
