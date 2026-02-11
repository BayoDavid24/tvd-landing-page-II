import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import machine1 from '../assets/vend1.png';
import machine2 from '../assets/vend2.png';
import machine3 from '../assets/vend1.png';
import machine4 from '../assets/vend3.png';
import machine5 from '../assets/vend4.png';

const machines = [
  { name: 'SNACKS VENDING MACHINE', image: machine1 },
  { name: 'COLD DRINK VENDING MACHINE', image: machine2 },
  { name: 'SNACKS VENDING MACHINE', image: machine3 },
  { name: 'DRINK AND SODA VENDING MACHINE', image: machine4 },
  { name: 'COMBO AND DUAL VENDING MACHINE', image: machine5 },
];

const Categories = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showForm, setShowForm] = useState(false);

  const nextSlide = () =>
    setCurrentIndex((prev) => (prev + 1) % machines.length);

  const prevSlide = () =>
    setCurrentIndex((prev) => (prev - 1 + machines.length) % machines.length);

  const slideWidth = 332;

  return (
    <section
      className="bg-[#111111] py-20 px-6 sm:px-10 lg:px-40 text-white"
      id="products"
    >
      <div className="max-w-[1400px] mx-auto text-center">
        {/* Heading */}
        <h2 className="text-[32px] sm:text-[44px] lg:text-[64px] font-extrabold mb-4">
          Categories Of Machines
        </h2>

        <p className="text-[16px] sm:text-[18px] lg:text-[20px] text-gray-300 mb-12 max-w-[900px] mx-auto">
          The Vending Depot provides automated self service products for individuals and businesses.
        </p>

        {/* Slider */}
        <div className="relative flex items-center justify-center gap-4 sm:gap-8 mb-12">
          {/* Left */}
          <button
            onClick={prevSlide}
            className="bg-white text-[#111111] w-12 h-12 sm:w-[60px] sm:h-[60px]
                       rounded-full flex items-center justify-center
                       hover:scale-110 transition shadow-lg"
          >
            <ChevronLeft size={28} />
          </button>

          {/* Slides */}
          <div className="overflow-hidden w-full max-w-[1000px]">
            <div
              className="flex gap-6 transition-transform duration-700 ease-out"
              style={{
                transform:
                  window.innerWidth >= 768
                    ? `translateX(calc(50% - ${(currentIndex + 0.5) * slideWidth}px))`
                    : `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {machines.map((machine, index) => {
                const isActive = index === currentIndex;

                return (
                  <div
                    key={index}
                    className={`bg-white rounded-3xl p-6 sm:p-8
                      w-full sm:w-[300px] flex-shrink-0
                      transition-all duration-500
                      ${
                        isActive
                          ? 'scale-100 opacity-100 shadow-2xl'
                          : 'scale-90 opacity-50'
                      }`}
                  >
                    <div className="w-full h-[260px] sm:h-[320px] rounded-2xl overflow-hidden mb-4">
                      <img
                        src={machine.image}
                        alt={machine.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {isActive && (
                      <h3 className="text-[18px] sm:text-[22px] font-semibold text-[#111111] text-center">
                        {machine.name}
                      </h3>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right */}
          <button
            onClick={nextSlide}
            className="bg-white text-[#111111] w-12 h-12 sm:w-[60px] sm:h-[60px]
                       rounded-full flex items-center justify-center
                       hover:scale-110 transition shadow-lg"
          >
            <ChevronRight size={28} />
          </button>
        </div>

        {/* CTA */}
        <button
          onClick={() => setShowForm(true)}
          className="bg-[#3A4DE1] text-white text-[16px] sm:text-lg
                     font-semibold px-10 sm:px-12 py-4 sm:py-5
                     rounded-full hover:-translate-y-1 hover:shadow-2xl transition"
        >
          Request Details
        </button>
      </div>

      {/* Modal (already mobile safe, just tightened spacing) */}
      {showForm && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[2000] p-4">
          <div className="bg-white rounded-3xl p-8 sm:p-12 max-w-[600px] w-full relative max-h-[90vh] overflow-y-auto">
            <button
              className="absolute top-4 right-4 w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center"
              onClick={() => setShowForm(false)}
            >
              <X size={24} className="text-[#111111]" />
            </button>

            <h3 className="text-[24px] sm:text-[32px] font-bold text-[#111111] mb-6">
              Request Machine Details
            </h3>

            <form className="space-y-5">
              {['Full Name', 'Email Address', 'Phone Number', 'Company Name'].map(
                (label, i) => (
                  <input
                    key={i}
                    placeholder={label}
                    className="w-full px-5 py-4 border-2 border-gray-300 rounded-xl focus:border-[#3A4DE1] focus:outline-none"
                  />
                )
              )}

              <textarea
                rows="4"
                placeholder="Tell us about your requirements"
                className="w-full px-5 py-4 border-2 border-gray-300 rounded-xl focus:border-[#3A4DE1] focus:outline-none"
              />

              <button
                type="submit"
                className="w-full bg-[#3A4DE1] text-white text-lg font-semibold py-4 rounded-xl hover:-translate-y-1 hover:shadow-xl transition"
              >
                Submit Request
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default Categories;
