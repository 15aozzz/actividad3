import React from 'react';

const CineSwipeLogo = ({ size = 200, showText = true }) => {
  return (
    <div className="cineswipe-container">
      <style>{`
        .cineswipe-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          background: #0A0A0A;
          padding: 40px;
          border-radius: 24px;
        }

        .logo-svg {
          filter: drop-shadow(0 0 15px rgba(229, 9, 20, 0.3));
          transition: transform 0.3s ease;
        }

        .logo-svg:hover {
          transform: scale(1.05);
        }

        .logo-text {
          font-size: 32px;
          font-weight: 800;
          letter-spacing: -1px;
          color: #FFFFFF;
          margin-top: 10px;
          text-transform: lowercase;
        }

        .text-swipe {
          color: #E50914; /* Netflix-style Red */
          position: relative;
        }

        /* Animation for the swipe feel */
        @keyframes swipe-reveal {
          0% { transform: translateX(-10px); opacity: 0; }
          100% { transform: translateX(0); opacity: 1; }
        }

        @keyframes pulse-glow {
          0%, 100% { filter: drop-shadow(0 0 10px rgba(229, 9, 20, 0.3)); }
          50% { filter: drop-shadow(0 0 20px rgba(229, 9, 20, 0.6)); }
        }

        .main-heart {
          animation: pulse-glow 3s infinite ease-in-out;
        }
      `}</style>

      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="logo-svg"
      >
        {/* Background Circle / Subtle Glow */}
        <defs>
          <linearGradient id="redGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF2E4D" />
            <stop offset="100%" stopColor="#E50914" />
          </linearGradient>
          
          <mask id="filmMask">
            <rect x="0" y="0" width="200" height="200" fill="white" />
            {/* Film perforations on the left side of the heart */}
            <rect x="35" y="60" width="6" height="8" rx="1" fill="black" />
            <rect x="35" y="80" width="6" height="8" rx="1" fill="black" />
            <rect x="38" y="100" width="6" height="8" rx="1" fill="black" />
            <rect x="42" y="120" width="6" height="8" rx="1" fill="black" />
            
            {/* Film perforations on the top left lobe */}
            <rect x="40" y="45" width="8" height="6" rx="1" fill="black" />
            <rect x="60" y="38" width="8" height="6" rx="1" fill="black" />
            <rect x="80" y="42" width="8" height="6" rx="1" fill="black" />
          </mask>
        </defs>

        {/* The Heart Shape - Stylized as a Film Strip */}
        <path
          className="main-heart"
          d="M100 165 C100 165 30 115 30 65 C30 35 60 25 80 35 C90 40 95 50 100 60 C105 50 110 40 120 35 C140 25 170 35 170 65 C170 115 100 165 100 165Z"
          fill="url(#redGradient)"
          mask="url(#filmMask)"
        />

        {/* A "Swipe" indicator or highlight */}
        <path
          d="M115 55 C125 50 150 60 150 85 C150 110 100 145 100 145"
          stroke="white"
          strokeWidth="6"
          strokeLinecap="round"
          strokeOpacity="0.8"
          strokeDasharray="1 15"
          className="swipe-trail"
        />

        {/* A small "play" triangle inside the heart to hint at Cine */}
        <path
          d="M92 75 L115 90 L92 105 Z"
          fill="white"
          opacity="0.9"
        />
        
        {/* Dynamic Swipe Line */}
        <path
          d="M140 130 L170 100"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.6"
        >
          <animate 
            attributeName="opacity" 
            values="0.2;0.8;0.2" 
            dur="2s" 
            repeatCount="indefinite" 
          />
        </path>
        <path
          d="M150 140 L180 110"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.4"
        >
          <animate 
            attributeName="opacity" 
            values="0.1;0.6;0.1" 
            dur="2s" 
            begin="0.5s"
            repeatCount="indefinite" 
          />
        </path>
      </svg>

      {showText && (
        <div className="logo-text">
          cine<span className="text-swipe">swipe</span>
        </div>
      )}
    </div>
  );
};

export default CineSwipeLogo;
