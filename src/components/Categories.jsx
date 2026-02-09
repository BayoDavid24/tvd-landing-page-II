import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import machine1 from '../assets/vend1.png';
import machine2 from '../assets/vend2.png';
import machine3 from '../assets/vend1.png';
import machine4 from '../assets/vend3.png';
import machine5 from '../assets/vend4.png';


const machines = [
  { name: 'SNACKS VENDING MACHINE', image: machine1 },
  { name: 'COLD DRINK  VENDING  MACHINE', image: machine2 },
  { name: 'SNACKS VENDING MACHINE', image: machine3 },
  { name: 'DRINK AND SODA VENDING MACHINE', image: machine4 },
  { name: 'COMBO AND DUAL VENDING MACHINE', image: machine5 },
];


const Categories = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % machines.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + machines.length) % machines.length);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you! We will contact you soon.');
    setShowForm(false);
    setFormData({ name: '', email: '', phone: '', company: '', message: '' });
  };

 const slideWidth = 332; // card width + gap


  return (
    <section className="bg-[#111111] px-40 py-16 text-white" id="products">
      <div className="max-w-[1400px] mx-auto px-8 text-center">
        <h2 className="text-[64px] font-extrabold mb-4">Categories Of Machines</h2>
        <p className="text-[20px] font-medium text-gray-300 mb-4 max-w-[800px] mx-auto">
          The Vending Depot provides automated self service products for individuals and businesses.
        </p>

        <div className="relative flex items-center justify-center gap-8 mb-4 py-12">
          <button 
            className="bg-white text-[#111111] w-[60px] h-[60px] rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg flex-shrink-0"
            onClick={prevSlide}
          >
            <ChevronLeft size={32} />
          </button>

          <div className="relative overflow-hidden mb-2">
  <div
    className="flex gap-8 transition-transform duration-700 ease-out"
    style={{
      transform: `translateX(calc(50% - ${(currentIndex + 0.5) * slideWidth}px))`,
    }}
  >
    {machines.map((machine, index) => {
      const isActive = index === currentIndex;

      return (
        <div
          key={index}
          className={`bg-white rounded-3xl p-8 w-[300px] flex-shrink-0 transition-all duration-500 ${
            isActive
              ? 'scale-100 opacity-100 shadow-2xl'
              : 'scale-90 opacity-50'
          }`}
        >
          <div className="w-full h-[350px] rounded-2xl overflow-hidden mb-4">
                <img
                    src={machine.image}
                    alt={machine.name}
                    className="w-full h-full object-cover"
                    />
                </div>

                {/* ✅ Name only shows for selected machine */}
                {isActive && (
                    <h3 className="text-[22px] font-semibold text-[#111111] text-center mt-4">
                    {machine.name}
                    </h3>
                )}
                </div>
            );
            })}
        </div>
        </div>


          <button 
            className="bg-white text-[#111111] w-[60px] h-[60px] rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg flex-shrink-0"
            onClick={nextSlide}
          >
            <ChevronRight size={32} />
          </button>
        </div>

        <button 
          className="bg-[#3A4DE1] text-white text-lg font-semibold px-12 py-5 rounded-full hover:-translate-y-1 hover:shadow-2xl transition-all"
          onClick={() => setShowForm(true)}
        >
          Request Details
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[2000] p-8">
          <div className="bg-white rounded-3xl p-12 max-w-[600px] w-full relative max-h-[90vh] overflow-y-auto">
            <button 
              className="absolute top-6 right-6 w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
              onClick={() => setShowForm(false)}
            >
              <X size={24} className="text-[#111111]" />
            </button>
            <h3 className="text-[32px] font-bold text-[#111111] mb-8">Request Machine Details</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl text-base focus:border-[#3A4DE1] focus:outline-none transition-colors"
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl text-base focus:border-[#3A4DE1] focus:outline-none transition-colors"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl text-base focus:border-[#3A4DE1] focus:outline-none transition-colors"
              />
              <input
                type="text"
                name="company"
                placeholder="Company Name"
                value={formData.company}
                onChange={handleInputChange}
                className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl text-base focus:border-[#3A4DE1] focus:outline-none transition-colors"
              />
              <textarea
                name="message"
                placeholder="Tell us about your requirements"
                value={formData.message}
                onChange={handleInputChange}
                rows="4"
                className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl text-base focus:border-[#3A4DE1] focus:outline-none transition-colors"
              ></textarea>
              <button 
                type="submit"
                className="w-full bg-[#3A4DE1] text-white text-lg font-semibold py-5 rounded-xl hover:-translate-y-1 hover:shadow-2xl transition-all"
              >
                Submit Request
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default Categories;