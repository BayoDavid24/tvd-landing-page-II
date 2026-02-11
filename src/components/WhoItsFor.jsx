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

const Card = ({
  image,
  label,
  index,
  activeIndex,
  setActiveIndex,
  className,
}) => {
  const isActive = activeIndex === index;

  return (
    <div
      className={`relative rounded-3xl overflow-hidden cursor-pointer transition-transform hover:scale-105 ${className}`}
      onMouseEnter={() => setActiveIndex(index)}
      onMouseLeave={() => setActiveIndex(null)}
      onClick={() =>
        setActiveIndex(isActive ? null : index)
      }
    >
      <img
        src={image}
        alt={label}
        className={`w-full h-full object-cover transition-all duration-300 ${
          isActive ? 'blur-md scale-105' : 'blur-0'
        }`}
      />

      <div
        className={`absolute inset-0 bg-black/50 flex items-center justify-center transition-opacity duration-300 ${
          isActive ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span
          className={`text-white text-[18px] sm:text-[22px] lg:text-[28px]
            font-bold text-center px-6 transition-all duration-300 ${
              isActive
                ? 'translate-y-0 opacity-100'
                : 'translate-y-5 opacity-0'
            }`}
        >
          {label}
        </span>
      </div>
    </div>
  );
};

const WhoItsFor = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="bg-gray-100 py-20 px-6 sm:px-10 lg:px-12">
      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-[32px] sm:text-[44px] lg:text-[64px] font-extrabold text-[#111111]">
          Who It&apos;s For
        </h2>
      </div>

      {/* Grid */}
      <div
        className="
          grid gap-6
          grid-cols-1 sm:grid-cols-2
          lg:grid-cols-4 lg:grid-rows-2
          max-w-[1400px] mx-auto
        "
      >
        {/* Desktop Bento Layout */}
        <Card
          {...audiences[0]}
          index={0}
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
          className="lg:col-span-1 lg:row-span-2 h-[240px] sm:h-[280px] lg:h-auto"
        />

        <Card
          {...audiences[1]}
          index={1}
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
          className="lg:col-span-2 lg:row-span-1 h-[240px] sm:h-[280px]"
        />

        <Card
          {...audiences[4]}
          index={4}
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
          className="lg:col-span-1 lg:row-span-2 lg:col-start-4 lg:row-start-1 h-[240px] sm:h-[280px] lg:h-auto"
        />

        <Card
          {...audiences[2]}
          index={2}
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
          className="lg:col-span-1 lg:row-span-1 h-[240px]"
        />

        <Card
          {...audiences[3]}
          index={3}
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
          className="lg:col-span-1 lg:row-span-1 h-[240px]"
        />
      </div>
    </section>
  );
};

export default WhoItsFor;
