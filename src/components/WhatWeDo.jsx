import React, { useState } from 'react';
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
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <section className="bg-black px-40 py-32" id="solutions">
      <div className="max-w-[1400px] justify-items-center mx-auto px-8">
        <div className="max-w-[1400px] mx-auto px-8 flex flex-col items-center text-center">
            <h1 className="text-[64px] font-extrabold text-[#E0E0E0] inline-block px-4 py-2 rounded-xl mb-2">
                What We Do
            </h1>

            <p className="text-[20px] font-medium text-[#E0E0E0] mb-16 max-w-full">
                The Vending Depot provides automated self service products for individuals and businesses.
            </p>
         </div>

        
     <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 justify-items-center">
          {solutions.map((solution, index) => (
            <div
                key={index}
                className="w-[450px] h-[550px] p-12 rounded-3xl relative overflow-hidden transition-all duration-500 cursor-pointer"
                style={{
                    backgroundColor:
                    hoveredCard === index ? solution.hoverBg : '#ffffff',
                }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
           >

              <div className="relative z-10">
                <h3
                    className={`text-[26px] font-semibold mb-6 transition-colors duration-300 ${
                        hoveredCard === index ? 'text-white' : 'text-[#111111]'
                    }`}
                    >
                    {solution.title}
                    </h3>

                    <p
                    className={`text-[20px] font-medium leading-relaxed transition-colors duration-300 ${
                        hoveredCard === index ? 'text-gray-300' : 'text-gray-600'
                    }`}
                    >
                    {solution.description}
                    </p>

              </div>
              
              <div className={`absolute bottom-12 right-12 transition-all duration-400 ${hoveredCard === index ? 'translate-x-24 opacity-0' : 'translate-x-0 opacity-100'}`}>
                <ArrowRight size={32} className="text-[#111111]" />
              </div>
              
              <div
                className={`absolute left-12 right-12 bottom-0 h-[350px] rounded-2xl overflow-hidden transition-all duration-500 ${
                    hoveredCard === index
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-full opacity-0'
                }`}
                >

                <img
                    src={solution.hoverImage}
                    alt={solution.title}
                    className="h-full object-cover object-bottom"
                    />

                </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;