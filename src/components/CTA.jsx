import React from 'react';
import laptop from '../assets/laptop.png';

const CTA = () => {
  return (
    <section className="bg-[#3A4DE1] px-40 py-24">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="bg-[#111] rounded-[30px] p-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center shadow-2xl">
          <div className="w-full h-[400px] rounded-3xl overflow-hidden">
            <img 
              src={laptop} 
              alt="Laptop" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-8">
            <h2 className="text-[32px] font-medium text-[#fff] leading-snug">
              Ready to get started with a vending machine?
            </h2>
            <button className="bg-[#3A4DE1] text-white text-lg font-semibold px-12 py-5 rounded-full hover:-translate-y-1 hover:shadow-2xl transition-all self-start">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;