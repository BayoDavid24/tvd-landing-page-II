import React, { useState } from 'react';
import logo from '../assets/logo.svg';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-[#111111] sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-40 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <img src={logo} alt="The Vending Depot" className="h-10" />

        {/* Desktop Links */}
        <div className="hidden md:flex gap-12">
          <a
            href="#products"
            className="text-white text-md font-medium hover:opacity-70 transition-opacity"
          >
            Products
          </a>
          <a
            href="#solutions"
            className="text-white text-md font-medium hover:opacity-70 transition-opacity"
          >
            Solutions
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#111111] border-t border-white/10">
          <div className="flex flex-col px-6 py-4 space-y-4">
            <a
              href="#products"
              className="text-white text-md font-medium hover:opacity-70"
              onClick={() => setMenuOpen(false)}
            >
              Products
            </a>
            <a
              href="#solutions"
              className="text-white text-md font-medium hover:opacity-70"
              onClick={() => setMenuOpen(false)}
            >
              Solutions
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
