import React from 'react';

interface SJMonogramProps {
  className?: string;
  size?: number;
}

export const SJMonogram: React.FC<SJMonogramProps> = ({ className = '', size = 40 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Sabeermohamed J Monogram"
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14"
        fill="#050714"
        stroke="url(#sjCosmicGrad)"
        strokeWidth="1.5"
      />
      <rect
        x="6"
        y="6"
        width="52"
        height="52"
        rx="10"
        stroke="rgba(56, 189, 248, 0.25)"
        strokeWidth="0.75"
      />
      <path
        d="M27.5 21.5C27.5 18.8 25.1 17 21.8 17C18.3 17 16 19 16 21.8C16 24.9 18.7 26.2 22.3 27.2C26.2 28.3 29 29.8 29 33.8C29 37.6 25.9 40 21.6 40C17.6 40 14.8 38 14.5 34.7"
        stroke="url(#sjCosmicGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M45 17.5V35.2C45 40.3 41.8 44 36.8 44C33.8 44 31.6 42.6 30.6 40.3"
        stroke="url(#sjCosmicGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="45" cy="17.5" r="1.7" fill="#E0F2FE" />
      <defs>
        <linearGradient id="sjCosmicGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E0F2FE" />
          <stop offset="0.5" stopColor="#38BDF8" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
    </svg>
  );
};
