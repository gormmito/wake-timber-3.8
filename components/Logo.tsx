
import React from 'react';

export const Logo: React.FC<{ className?: string, dark?: boolean, showText?: boolean }> = ({ 
  className = "", 
  dark = false,
  showText = true 
}) => {
  // Direct Cloudinary link for the high-quality business logo
  const logoUrl = "https://res.cloudinary.com/dt6ehbxw4/image/upload/image_1_ombwmi";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative">
        <img 
          src={logoUrl} 
          alt="Wake Timber & Furnishings Logo" 
          className="h-14 w-auto object-contain transition-transform hover:scale-105 duration-300"
          style={{ 
            // We remove the filter: invert(1) to keep the logo's original colors 
            // as requested. We can add a slight brightness boost if it's on a dark background.
            filter: dark ? 'brightness(1.1)' : 'none' 
          }}
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://imgur.com/Rsslfwm.png";
          }}
        />
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
          <span className={`font-extrabold uppercase tracking-tight text-lg serif ${dark ? 'text-white' : 'text-[#85562E]'}`}>
            Wake Timber
          </span>
          <div className="flex items-center gap-1">
            <span className={`text-xs font-bold uppercase tracking-[0.2em] opacity-80 ${dark ? 'text-stone-300' : 'text-stone-600'}`}>
              & Furnishings
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
