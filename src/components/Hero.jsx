import React from 'react';
import heroBg from '../assets/hero-bg.png';

const Hero = () => {
  return (
    <section
      className="
        relative min-h-[90vh]
        px-6 sm:px-10 md:px-16 lg:px-40
        flex items-center
        bg-cover bg-center
      "
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto w-full">
        <div className="text-center lg:text-left">
          
          <h1
            className="
              text-[48px] sm:text-[64px] md:text-[80px] lg:text-[96px] xl:text-[128px]
              max-w-[500px]
              font-extrabold
              leading-none
              mb-6
              text-white
              mx-auto lg:mx-0
            "
          >
            Vend Box
          </h1>

          <p
            className="
              text-[16px] sm:text-[18px] md:text-[20px]
              font-medium
              text-gray-200
              max-w-[500px]
              mx-auto lg:mx-0
            "
          >
            Automated Self Service at its finest
          </p>

        </div>
      </div>
    </section>
  );
};

export default Hero;
