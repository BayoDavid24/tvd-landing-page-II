import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import sol1 from '../assets/sol1.png';
import sol2 from '../assets/sol2.png';
import sol3 from '../assets/sol3.png';
import sol4 from '../assets/sol4.png';

const solutions = [
  {
    title: 'Vending machines for sale',
    description:
      'The Vending Depot provides automated self service products for individuals and businesses.',
    hoverImage: sol1,
    hoverBg: '#111111',
  },
  {
    title: 'Micro Markets',
    description:
      'Open-concept retail spaces offering fresh food, beverages, and snacks with 24/7 accessibility.',
    hoverImage: sol2,
    hoverBg: '#272727',
  },
  {
    title: 'Coffee & Beverage Stations',
    description:
      'Premium coffee machines and beverage dispensers for offices and commercial spaces.',
    hoverImage: sol3,
    hoverBg: '#404040',
  },
  {
    title: 'Custom Solutions',
    description:
      'Tailored vending solutions designed specifically for your business needs and space requirements.',
    hoverImage: sol4,
    hoverBg: '#5C5C5C',
  },
];

const WhatWeDo = () => {
  const [activeCards, setActiveCards] = useState([]);
  const cardRefs = useRef([]);

  useEffect(() => {
    // Intersection Observer for mobile view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index);
          if (entry.isIntersecting) {
            setActiveCards((prev) => [...prev, index]);
          }
        });
      },
      { threshold: 0.5 } // show when 50% visible
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      cardRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  return (
    <section className="bg-black py-20 px-6 sm:px-10 lg:px-40" id="solutions">
      {/* Header */}
      <div className="max-w-[1400px] mx-auto text-center mb-16">
        <h1 className="text-[36px] sm:text-[48px] lg:text-[64px] font-extrabold text-[#E0E0E0] mb-4">
          What We Do
        </h1>

        <p className="text-[16px] sm:text-[18px] lg:text-[20px] font-medium text-[#E0E0E0] max-w-[900px] mx-auto">
          The Vending Depot provides automated self service products for individuals and businesses.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-[1400px] mx-auto">
        {solutions.map((solution, index) => {
          const isActive = activeCards.includes(index);

          return (
            <div
              key={index}
              data-index={index}
              ref={(el) => (cardRefs.current[index] = el)}
              className="
                w-full max-w-[450px] mx-auto
                min-h-[480px] sm:min-h-[520px]
                p-8 sm:p-10 lg:p-12
                rounded-3xl relative overflow-hidden
                transition-all duration-500
                cursor-pointer
              "
              style={{
                backgroundColor: isActive ? solution.hoverBg : '#ffffff',
              }}
            >
              {/* Text */}
              <div className="relative z-10">
                <h3
                  className={`text-[22px] sm:text-[24px] lg:text-[26px] font-semibold mb-4 transition-colors ${
                    isActive ? 'text-white' : 'text-[#111111]'
                  }`}
                >
                  {solution.title}
                </h3>

                <p
                  className={`text-[16px] sm:text-[18px] lg:text-[20px] font-medium leading-relaxed transition-colors ${
                    isActive ? 'text-gray-300' : 'text-gray-600'
                  }`}
                >
                  {solution.description}
                </p>
              </div>

              {/* Arrow (desktop only) */}
              <div
                className={`hidden md:block absolute bottom-10 right-10 transition-all ${
                  isActive ? 'translate-x-24 opacity-0' : 'opacity-100'
                }`}
              >
                <ArrowRight size={28} className="text-[#111111]" />
              </div>

              {/* Image reveal */}
              <div
                className={`absolute left-8 right-8 bottom-0 h-[260px] sm:h-[300px] rounded-2xl overflow-hidden transition-all duration-500 ${
                  isActive ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                }`}
              >
                <img
                  src={solution.hoverImage}
                  alt={solution.title}
                  className="h-full w-full object-cover object-bottom"
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default WhatWeDo;
