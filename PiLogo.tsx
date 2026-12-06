import React from 'react';

interface PiLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
  className?: string;
}

export const PiLogo: React.FC<PiLogoProps> = ({
  size = 'md',
  animated = false,
  className = '',
}) => {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-24 h-24',
    xl: 'w-36 h-36',
  };

  return (
    <div className={`relative inline-flex items-center justify-center select-none ${sizeMap[size]} ${className}`}>
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-600/30 via-amber-500/20 to-violet-500/30 blur-md pointer-events-none" />

      {animated && (
        <div className="absolute -inset-2 rounded-full border border-amber-500/20 border-dashed animate-spin-slow pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
        </div>
      )}

      {animated && (
        <div className="absolute -inset-4 rounded-full border border-purple-500/15 border-dotted animate-reverse-spin-slow pointer-events-none" />
      )}

      <div className="relative w-full h-full rounded-full bg-gradient-to-br from-[#2a114f] via-[#1a0b33] to-[#0d051c] border border-amber-500/40 shadow-[0_0_20px_rgba(245,158,11,0.25)] flex items-center justify-center overflow-hidden">
        <img
          src="/paywithpi.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="w-full h-full rounded-full object-contain"
        />
      </div>
    </div>
  );
};
