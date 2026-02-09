import React, { useState } from 'react';

const audiences = [
  {
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=600&fit=crop',
    label: 'Corporate Offices',
  },
  {
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=500&h=500&fit=crop',
    label: 'Retail Locations',
  },
  {
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=400&fit=crop',
    label: 'Educational Institutions',
  },
  {
    image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=400&h=400&fit=crop',
    label: 'Healthcare Facilities',
  },
  {
    image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=500&h=500&fit=crop',
    label: 'Manufacturing Plants',
  },
];

const Card = ({ image, label, index, hoveredIndex, setHoveredIndex, className }) => (
  <div
    className={`relative rounded-3xl overflow-hidden cursor-pointer transition-transform hover:scale-105 ${className}`}
    onMouseEnter={() => setHoveredIndex(index)}
    onMouseLeave={() => setHoveredIndex(null)}
  >
    <img
      src={image}
      alt={label}
      className={`w-full h-full object-cover transition-all duration-300 ${
        hoveredIndex === index ? 'blur-lg' : 'blur-0'
      }`}
    />

    <div
      className={`absolute inset-0 bg-black/50 flex items-center justify-center transition-opacity duration-300 ${
        hoveredIndex === index ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <span
        className={`text-white text-[28px] font-bold text-center px-8 transition-all duration-300 ${
          hoveredIndex === index
            ? 'translate-y-0 opacity-100'
            : 'translate-y-5 opacity-0'
        }`}
      >
        {label}
      </span>
    </div>
  </div>
);

const WhoItsFor = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section className="bg-gray-100 w-full min-h-screen py-24">
      {/* Heading */}
      <div className="w-full text-center mb-16 px-8">
        <h2 className="text-[64px] font-extrabold text-[#111111]">
          Who It's For
        </h2>
      </div>

      {/* Bento Grid */}
      <div className="w-full h-[70vh] grid grid-cols-4 grid-rows-2 gap-6 px-12">
        {/* First column (tall) */}
        <Card
          {...audiences[0]}
          index={0}
          hoveredIndex={hoveredIndex}
          setHoveredIndex={setHoveredIndex}
          className="col-span-1 row-span-2"
        />

        {/* Middle top (wide) */}
        <Card
          {...audiences[1]}
          index={1}
          hoveredIndex={hoveredIndex}
          setHoveredIndex={setHoveredIndex}
          className="col-span-2 row-span-1"
        />

        {/* Last column (tall) */}
        <Card
          {...audiences[4]}
          index={4}
          hoveredIndex={hoveredIndex}
          setHoveredIndex={setHoveredIndex}
          className="col-span-1 row-span-2 col-start-4 row-start-1"
        />

        {/* Middle bottom left */}
        <Card
          {...audiences[2]}
          index={2}
          hoveredIndex={hoveredIndex}
          setHoveredIndex={setHoveredIndex}
          className="col-span-1 row-span-1 col-start-2"
        />

        {/* Middle bottom right */}
        <Card
          {...audiences[3]}
          index={3}
          hoveredIndex={hoveredIndex}
          setHoveredIndex={setHoveredIndex}
          className="col-span-1 row-span-1 col-start-3"
        />
      </div>
    </section>
  );
};

export default WhoItsFor;
