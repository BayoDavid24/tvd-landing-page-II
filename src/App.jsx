import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhatWeDo from './components/WhatWeDo';
import Categories from './components/Categories';
import HowItWorks from './components/HowItWorks';
import WhoItsFor from './components/WhoItsFor';
import CTA from './components/CTA';
import Footer from './components/Footer';
import CookieNotification from './components/CookieNotification';

function App() {
  return (
    <div className="w-full overflow-x-hidden">
      <Navbar />
      <Hero />
      <WhatWeDo />
      <Categories />
      <HowItWorks />
      <WhoItsFor />
      <CTA />
      <Footer />
      <CookieNotification />
    </div>
  );
}

export default App;