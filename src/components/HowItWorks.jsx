import React from 'react';
import step1 from '../assets/step1.png';
import step2 from '../assets/step2.png';
import step3 from '../assets/step3.png';
import step4 from '../assets/step4.png';


const steps = [
  {
    number: '1',
    title: 'Contact Us',
    description: 'provides automated self service products for individuals and businesses.',
    image: step1,
  },
  {
    number: '2',
    title: 'We recommend  a machine',
    description: 'provides automated self service products for individuals and businesses.',
    image: step2,
  },
  {
    number: '3',
    title: 'We deliver & install',
    description: 'We tailor the product selection and machine configuration to match your specific audience and preferences.',
    image: step3,
  },
  {
    number: '4',
    title: 'You start operating',
    description: 'Professional installation by our certified technicians ensures everything is set up perfectly and ready to go.',
    image: step4,
  },

];

const HowItWorks = () => {
  return (
    <section className="bg-white px-40 py-16">
      <div className="max-w-[1400px] mx-auto px-8">
        <h2 className="text-[64px] font-extrabold text-[#111111] text-center mb-24">
          How It Works
        </h2>

        <div className="flex flex-col gap-32">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-screen ${
                index % 2 === 0 ? '' : 'lg:grid-flow-dense'
              }`}
            >
              <div className={`${index % 2 === 0 ? 'text-left' : 'text-right lg:col-start-2'}`}>
                <div className="text-[64px] font-extrabold text-[#3A4DE1] mb-4">
                  {step.number}
                </div>
                <h3 className="text-[48px] font-bold text-[#111111] mb-8">
                  {step.title}
                </h3>
                <p className="text-[32px] font-medium text-gray-600 leading-relaxed max-w-[600px]">
                  {step.description}
                </p>
              </div>

              <div className={`${index % 2 === 0 ? 'lg:ml-8' : 'lg:mr-8 lg:col-start-1 lg:row-start-1'}`}>
                <div className="w-full h-[500px] rounded-[30px] overflow-hidden shadow-2xl">
                  <img src={step.image} alt={step.title} className="w-full h-full object-cover" />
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