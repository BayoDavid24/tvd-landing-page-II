import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import logo from '../assets/logo.svg';

const Footer = () => {
  return (
    <footer className="bg-black text-white px-40 py-16">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-12">
          <div className="flex items-center">
            <img src={logo} alt="The Vending Depot" className="h-12 brightness-0 invert" />
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-xl font-semibold mb-2">Contact</h4>
            <a href="mailto:hello@thevendingdepot.co" className="text-gray-400 hover:text-white transition-colors">
              hello@thevendingdepot.co
            </a>
            <a href="tel:+1234567890" className="text-gray-400 hover:text-white transition-colors">
              +1 (234) 567-890
            </a>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex gap-4">
              <a href="#" className="w-11 h-11 rounded-full bg-[#222] flex items-center justify-center hover:bg-[#3A4DE1] hover:-translate-y-1 transition-all">
                <Facebook size={24} />
              </a>
              <a href="#" className="w-11 h-11 rounded-full bg-[#222] flex items-center justify-center hover:bg-[#3A4DE1] hover:-translate-y-1 transition-all">
                <Twitter size={24} />
              </a>
              <a href="#" className="w-11 h-11 rounded-full bg-[#222] flex items-center justify-center hover:bg-[#3A4DE1] hover:-translate-y-1 transition-all">
                <Instagram size={24} />
              </a>
              <a href="#" className="w-11 h-11 rounded-full bg-[#222] flex items-center justify-center hover:bg-[#3A4DE1] hover:-translate-y-1 transition-all">
                <Linkedin size={24} />
              </a>
            </div>
            <p className="text-gray-400 leading-relaxed">
              123 Business Park Drive<br />
              Suite 456<br />
              Los Angeles, CA 90001
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500 text-sm">&copy; 2026 The Vending Depot. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;