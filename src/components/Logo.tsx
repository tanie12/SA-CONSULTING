import React, { useState } from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({ className = '', variant = 'dark' }) => {
  const isDarkBg = variant === 'light'; // light text for dark background
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {!imgError ? (
        <img
          src="/logo.png"
          alt="S.A. Consulting Logo"
          className="h-10 w-auto object-contain shrink-0"
          onError={() => setImgError(true)}
        />
      ) : (
        /* Emblem SVG matching reference screenshot diamond */
        <div className="relative w-10 h-10 shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm" fill="none">
            {/* Top Diamond Facet - Purple */}
            <polygon points="50,10 85,45 50,50" fill="#5842C3" />
            {/* Left Diamond Facet - Cyan/Teal */}
            <polygon points="50,10 50,50 15,45" fill="#06B6D4" />
            {/* Bottom Diamond Facet - Orange */}
            <polygon points="50,50 85,45 50,90" fill="#F95716" />
            {/* Right/Left Bottom Facet - Navy */}
            <polygon points="15,45 50,50 50,90" fill="#1B254B" />
            {/* Inner Golden Diamond Emblem */}
            <polygon points="50,25 68,45 50,65 32,45" fill="#FF9F1C" opacity="0.9" />
            <polygon points="50,32 60,45 50,58 40,45" fill="#FFFFFF" />
          </svg>
        </div>
      )}

      {/* Typography */}
      <div className="flex flex-col justify-center">
        <span
          className={`font-black text-lg tracking-tight leading-none font-heading ${
            isDarkBg ? 'text-white' : 'text-[#1B254B]'
          }`}
        >
          S.A. CONSULTING
        </span>
        <span
          className={`text-[9px] font-black tracking-wider uppercase mt-1 leading-none ${
            isDarkBg ? 'text-orange-400' : 'text-[#F95716]'
          }`}
        >
          PT. SINERGI ANUGRAH NUSANTARA
        </span>
      </div>
    </div>
  );
};

