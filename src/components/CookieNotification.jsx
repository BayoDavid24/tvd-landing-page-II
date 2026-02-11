import React, { useState, useEffect } from 'react';

const CookieNotification = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Check localStorage on mount
  useEffect(() => {
    const cookieChoice = localStorage.getItem('cookiesAccepted');
    // Show banner only if user has not made a choice
    if (cookieChoice !== 'true' && cookieChoice !== 'false') {
      setIsVisible(true);
    }
  }, []);

  if (!isVisible) return null;

  const handleAccept = () => {
    localStorage.setItem('cookiesAccepted', 'true');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookiesAccepted', 'false');
    setIsVisible(false);
  };

  return (
    <div
      className="
        fixed bottom-0 left-0 right-0 sm:bottom-8 sm:right-8 sm:left-auto
        w-full sm:max-w-[600px]
        bg-[#3A4DE1]
        rounded-t-3xl sm:rounded-3xl
        p-6 sm:p-8
        shadow-2xl
        z-[3000]
      "
    >
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
        {/* Text */}
        <div className="flex-1">
          <h3 className="text-lg sm:text-2xl font-bold text-white mb-2">
            Cookies Notification
          </h3>
          <p className="text-sm sm:text-base text-white/90">
            This website uses cookies to optimize your experience. Read our{' '}
            <a href="#privacy" className="underline font-semibold">
              Privacy Policy
            </a>.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
          <button
            onClick={handleAccept}
            className="bg-white text-[#3A4DE1] px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold w-full sm:w-auto"
          >
            Accept
          </button>
          <button
            onClick={handleDecline}
            className="border-2 border-white text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold w-full sm:w-auto"
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieNotification;
