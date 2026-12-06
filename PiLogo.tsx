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
      {/* Outer ambient glow */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-600/30 via-amber-500/20 to-violet-500/30 blur-md pointer-events-none" />

      {/* Rotating orbit ring */}
      {animated && (
        <div className="absolute -inset-2 rounded-full border border-amber-500/20 border-dashed animate-spin-slow pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
        </div>
      )}

      {/* Counter-rotating subtle ring */}
      {animated && (
        <div className="absolute -inset-4 rounded-full border border-purple-500/15 border-dotted animate-reverse-spin-slow pointer-events-none" />
      )}

      {/* Main Coin / Badge Body */}
      <div className="relative w-full h-full rounded-full bg-gradient-to-br from-[#2a114f] via-[#1a0b33] to-[#0d051c] border border-amber-500/40 shadow-[0_0_20px_rgba(245,158,11,0.25)] flex items-center justify-center overflow-hidden">
        {/* Shimmer overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-amber-400/5 to-white/10 pointer-events-none" />

        {/* Inner concentric ring */}
        <div className="absolute inset-1 rounded-full border border-amber-500/20 pointer-events-none" />

        {/* SVG Pi Symbol */}
        <svg
          viewBox="0 0 100 100"
          className="w-3/5 h-3/5 fill-current text-amber-400 drop-shadow-[0_2px_8px_rgba(251,191,36,0.6)]"
          aria-hidden="true"
        >
          {/* Stylized Greek Pi (π) */}
          <path
            d="M24 30 C 24 26, 76 26, 76 30 C 76 32, 70 33, 66 33 L 66 65 C 66 70, 70 71, 74 71 C 76 71, 78 72, 76 75 C 72 77, 60 77, 58 72 C 57 70, 58 66, 58 62 L 58 33 L 42 33 L 42 66 C 42 71, 38 75, 30 75 C 26 75, 23 73, 24 70 C 26 70, 28 69, 31 68 C 34 67, 34 64, 34 60 L 34 33 C 28 33, 24 31, 24 30 Z"
            fill="url(#piGoldGrad)"
          />
          <defs>
            <linearGradient id="piGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
};
