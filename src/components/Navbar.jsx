import React from 'react';
import logo from '../assets/logo.svg';

const Navbar = () => {
  return (
    <nav className="bg-[#111111] sticky px-40 top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-8 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <img src={logo} alt="The Vending Depot" className="h-10" />
        </div>
        <div className="flex gap-12">
          <a href="#products" className="text-white text-md font-medium hover:opacity-70 transition-opacity">
            Products
          </a>
          <a href="#solutions" className="text-white text-md font-medium hover:opacity-70 transition-opacity">
            Solutions
          </a>
        </div>
        <div>
             
        </div>
      </div>
    </nav>
  );
};

export default Navbar;