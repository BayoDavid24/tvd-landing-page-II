import React from 'react';
import laptop from '../assets/laptop.png';

const CTA = () => {
  return (
    <section className="bg-[#3A4DE1] py-16 px-6 sm:px-10 lg:px-40">
      <div className="max-w-[1400px] mx-auto">
        <div
          className="
            bg-[#111]
            rounded-[24px] sm:rounded-[30px]
            p-8 sm:p-12 lg:p-16
            grid grid-cols-1 lg:grid-cols-2
            gap-10 lg:gap-16
            items-center
            shadow-2xl
          "
        >
          {/* Image */}
          <div className="w-full h-[220px] sm:h-[300px] lg:h-[400px] rounded-2xl sm:rounded-3xl overflow-hidden">
            <img
              src={laptop}
              alt="Laptop"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col gap-6 sm:gap-8 text-center lg:text-left">
            <h2 className="text-[22px] sm:text-[26px] lg:text-[32px] font-medium text-white leading-snug">
              Ready to get started with a vending machine?
            </h2>

            <button
              className="
                bg-[#3A4DE1]
                text-white
                text-[16px] sm:text-lg
                font-semibold
                px-10 sm:px-12
                py-4 sm:py-5
                rounded-full
                hover:-translate-y-1
                hover:shadow-2xl
                transition-all
                self-center lg:self-start
              "
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
