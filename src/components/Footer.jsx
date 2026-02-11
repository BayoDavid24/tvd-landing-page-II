import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import logo from '../assets/logo.svg';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-16 px-6 sm:px-10 lg:px-40">
      <div className="max-w-[1400px] mx-auto">
        {/* Top */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-12">
          {/* Logo */}
          <div className="flex justify-center md:justify-start">
            <img
              src={logo}
              alt="The Vending Depot"
              className="h-10 sm:h-12 brightness-0 invert"
            />
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center md:items-start gap-4 text-center md:text-left">
            <h4 className="text-lg sm:text-xl font-semibold mb-2">
              Contact
            </h4>

            <a
              href="mailto:hello@thevendingdepot.co"
              className="text-gray-400 hover:text-white transition-colors"
            >
              hello@thevendingdepot.co
            </a>

            <a
              href="tel:+1234567890"
              className="text-gray-400 hover:text-white transition-colors"
            >
              +1 (234) 567-890
            </a>
          </div>

          {/* Social + Address */}
          <div className="flex flex-col items-center md:items-start gap-6 text-center md:text-left">
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map(
                (Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-11 h-11 rounded-full bg-[#222] flex items-center justify-center
                               hover:bg-[#3A4DE1] hover:-translate-y-1 transition-all"
                  >
                    <Icon size={22} />
                  </a>
                )
              )}
            </div>

            <p className="text-gray-400 leading-relaxed text-sm sm:text-base">
              123 Business Park Drive<br />
              Suite 456<br />
              Los Angeles, CA 90001
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            &copy; 2026 The Vending Depot. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
