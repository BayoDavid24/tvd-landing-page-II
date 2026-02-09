import React, { useState } from 'react';

const CookieNotification = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  const handleAccept = () => {
    setIsVisible(false);
    localStorage.setItem('cookiesAccepted', 'true');
  };

  const handleDecline = () => {
    setIsVisible(false);
    localStorage.setItem('cookiesAccepted', 'false');
  };

  return (
    <div 
      className="fixed bottom-8 right-8 max-w-[600px] bg-[#3A4DE1] rounded-3xl p-8 shadow-2xl z-[3000] animate-slideIn"
      style={{
        backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255, 255, 255, 0.05) 35px, rgba(255, 255, 255, 0.05) 70px)`
      }}
    >
      <div className="flex gap-8 items-start">
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-white mb-4">Cookies Notification</h3>
          <p className="text-sm text-white/90 leading-relaxed">
            This website uses cookies to optimize your experience and to provide us insight on how to interact with the site. 
            All information shared with us through cookies are secure and covered by our data privacy obligations. 
            You can access our <a href="#privacy" className="underline font-semibold hover:opacity-80">Privacy Policy here</a>.
          </p>
        </div>
        <div className="flex flex-col gap-3 flex-shrink-0">
          <button 
            className="bg-white text-[#3A4DE1] px-8 py-3 rounded-full text-base font-semibold hover:-translate-y-1 hover:shadow-lg transition-all whitespace-nowrap"
            onClick={handleAccept}
          >
            Accept
          </button>
          <button 
            className="bg-transparent text-white border-2 border-white px-8 py-3 rounded-full text-base font-semibold hover:bg-white/10 transition-all whitespace-nowrap"
            onClick={handleDecline}
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieNotification;