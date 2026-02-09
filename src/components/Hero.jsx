import React from 'react';
import heroBg from '../assets/hero-bg.png'; // adjust path if needed

const Hero = () => {
  return (
    <section
      className="relative min-h-[90vh] px-40 flex items-center bg-cover bg-center"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/10" />

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-0 px-16">
        <div className="text-left s">
          <h1 className="text-[96px] lg:text-[128px] max-w-[500px] font-extrabold leading-none mb-6 text-white">
            Vend Box
          </h1>
          <p className="text-[20px] font-medium text-gray-200 max-w-[500px]">
            Automated Self Service at its finest
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
