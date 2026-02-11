import React from 'react';
import step1 from '../assets/step1.png';
import step2 from '../assets/step2.png';
import step3 from '../assets/step3.png';
import step4 from '../assets/step4.png';

const steps = [
  {
    number: '1',
    title: 'Contact Us',
    description: 'Provides automated self service products for individuals and businesses.',
    image: step1,
  },
  {
    number: '2',
    title: 'We recommend a machine',
    description: 'Provides automated self service products for individuals and businesses.',
    image: step2,
  },
  {
    number: '3',
    title: 'We deliver & install',
    description:
      'We tailor the product selection and machine configuration to match your specific audience and preferences.',
    image: step3,
  },
  {
    number: '4',
    title: 'You start operating',
    description:
      'Professional installation by our certified technicians ensures everything is set up perfectly and ready to go.',
    image: step4,
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-white py-20 px-6 sm:px-10 lg:px-40">
      <div className="max-w-[1400px] mx-auto">
        {/* Heading */}
        <h2 className="text-[32px] sm:text-[44px] lg:text-[64px] font-extrabold text-[#111111] text-center mb-20">
          How It Works
        </h2>

        {/* Steps */}
        <div className="flex flex-col gap-20 lg:gap-32">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                index % 2 !== 0 ? 'lg:grid-flow-dense' : ''
              }`}
            >
              {/* Text */}
              <div
                className={`text-center lg:text-left ${
                  index % 2 !== 0 ? 'lg:col-start-2' : ''
                }`}
              >
                <div className="text-[40px] sm:text-[52px] lg:text-[64px] font-extrabold text-[#3A4DE1] mb-4">
                  {step.number}
                </div>

                <h3 className="text-[24px] sm:text-[32px] lg:text-[48px] font-bold text-[#111111] mb-6">
                  {step.title}
                </h3>

                <p className="text-[16px] sm:text-[18px] lg:text-[22px] font-medium text-gray-600 leading-relaxed max-w-[600px] mx-auto lg:mx-0">
                  {step.description}
                </p>
              </div>

              {/* Image */}
              <div
                className={`${
                  index % 2 !== 0
                    ? 'lg:col-start-1 lg:row-start-1'
                    : ''
                }`}
              >
                <div className="w-full h-[260px] sm:h-[360px] lg:h-[500px] rounded-[24px] overflow-hidden shadow-2xl">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
