import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = ({ cartAmount }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src="./icon.svg" alt="Logo" className="w-10 h-10" />
          <span className="text-xl font-bold text-gray-800">MenFashion</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <li><a href="#Hero" className="hover:text-blue-500 cursor-pointer">Home</a></li>
          <li><a href="#Shop" className="hover:text-blue-500 cursor-pointer">Products</a></li>
          <li><a href="#About" className="hover:text-blue-500 cursor-pointer">About</a></li>
          <li><a href="#Contact" className="hover:text-blue-500 cursor-pointer">Contact</a></li>
        </ul>

        {/* Cart + Profile (Desktop) */}
        <div className="hidden md:flex space-x-6 items-center text-gray-700 font-medium gap-3">
          <div className="relative flex items-center cursor-pointer text-gray-700 font-medium hover:text-blue-500 transition">
            <span className="mr-2">🛒</span>
            <span>Cart</span>
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow">
              {cartAmount}
            </span>
          </div>
          <span className="hover:text-blue-500 cursor-pointer">Profile</span>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-2xl text-gray-700"
          onClick={toggleMenu}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <ul className="flex flex-col space-y-4 px-6 py-4 text-gray-700 font-medium">
            <li>
              <a href="#Hero" onClick={() => setIsOpen(false)} className="hover:text-blue-500 cursor-pointer">Home</a>
            </li>
            <li>
              <a href="#Shop" onClick={() => setIsOpen(false)} className="hover:text-blue-500 cursor-pointer">Products</a>
            </li>
            <li>
              <a href="#About" onClick={() => setIsOpen(false)} className="hover:text-blue-500 cursor-pointer">About</a>
            </li>
            <li>
              <a href="#Contact" onClick={() => setIsOpen(false)} className="hover:text-blue-500 cursor-pointer">Contact</a>
            </li>
            <li className="relative flex items-center">
              <span className="mr-2">🛒</span>
              <span>Cart</span>
              <span className="ml-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow">
                {cartAmount}
              </span>
            </li>
            <li className="hover:text-blue-500 cursor-pointer">Profile</li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
