import React from 'react';
import { PhoneCall } from 'lucide-react';

const FloatingActions = () => {
  return (
    <div className="floating-actions">
      {/* WhatsApp Button using standard WhatsApp API link */}
      <a 
        href="https://wa.me/919906595693?text=Hi%2C%20I%20would%20like%20to%20book%20a%20physiotherapy%20consultation." 
        target="_blank" 
        rel="noreferrer" 
        className="float-btn whatsapp"
        aria-label="Chat on WhatsApp"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="32" 
          height="32" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
      </a>

      {/* Mobile-only Phone Button */}
      <a 
        href="tel:+919906595693" 
        className="float-btn call"
        aria-label="Call Clinic"
      >
        <PhoneCall size={28} />
      </a>
    </div>
  );
};

export default FloatingActions;
