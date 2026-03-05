import React from "react";
import { FaSearch, FaBars, FaPhoneAlt } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 text-white">
      <div className="flex items-center justify-between px-12 py-5">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-r from-purple-600 to-blue-500 p-3 rounded-full text-sm">
            ▶
          </div>
          <h1 className="text-2xl font-bold">ewebot</h1>
        </div>

        {/* Menu */}
        <ul className="hidden md:flex gap-8 font-medium">
          <li className="hover:text-blue-400 cursor-pointer">Home ▼</li>
          <li className="hover:text-blue-400 cursor-pointer">Pages ▼</li>
          <li className="hover:text-blue-400 cursor-pointer">Mega Menu ▼</li>
          <li className="hover:text-blue-400 cursor-pointer">Blog ▼</li>
          <li className="hover:text-blue-400 cursor-pointer">Shop ▼</li>
          <li className="hover:text-blue-400 cursor-pointer">Contacts</li>
        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center gap-2 font-medium">
            <FaPhoneAlt />
            <span>Call Us: 800 2563 123</span>
          </div>
          <FaSearch className="cursor-pointer text-lg" />
          <FaBars className="cursor-pointer text-lg" />
        </div>

      </div>
    </nav>
  );
};

export default Navbar;