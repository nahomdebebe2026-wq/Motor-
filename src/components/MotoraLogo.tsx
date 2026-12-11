import React from 'react';

interface MotoraLogoProps {
  className?: string;
}

export const MotoraLogo: React.FC<MotoraLogoProps> = ({ className = 'w-8 h-8' }) => {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="10"
        stroke="#C9A96E"
        strokeWidth="1.5"
        fill="#121418"
      />
      <path
        d="M11 32V17.5L18.5 25L24 16L29.5 25L37 17.5V32"
        stroke="#F5F4F0"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 36.5H37"
        stroke="#C9A96E"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M21 12.5H27"
        stroke="#B91C1C"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};
