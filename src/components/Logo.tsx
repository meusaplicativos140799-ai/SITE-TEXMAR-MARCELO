import React from 'react';

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "h-10 text-white" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 455 145"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Texmar Engenharia Logo"
    >
      {/* 
        TEXMAR Geometric Wordmark
        - Letters: currentColor (inherits text color, e.g. text-white)
        - Orange Triangle Accent: #FF5300 (orange is kept)
      */}
      <g fill="currentColor">
        {/* T */}
        <rect x="10" y="20" width="60" height="12" />
        <rect x="34" y="20" width="12" height="60" />

        {/* E - Three horizontal parallel bars (Tesla-style) */}
        <rect x="85" y="20" width="55" height="12" />
        <rect x="85" y="44" width="55" height="12" />
        <rect x="85" y="68" width="55" height="12" />

        {/* X */}
        <path d="M 155,20 L 171,20 L 185,47 L 199,20 L 215,20 L 196,50 L 215,80 L 199,80 L 185,53 L 171,80 L 155,80 L 174,50 Z" />

        {/* M */}
        <path d="M 230,80 L 230,20 L 246,20 L 262.5,50 L 279,20 L 295,20 L 295,80 L 283,80 L 283,35 L 268,63 L 257,63 L 242,35 L 242,80 Z" />

        {/* A (Legs only) */}
        <path d="M 310,80 L 333,20 L 347,20 L 370,80 L 357,80 L 340,36 L 323,80 Z" />

        {/* R (with internal transparent hole using evenodd fill rule) */}
        <path 
          fillRule="evenodd" 
          clipRule="evenodd"
          d="M 385,80 L 385,20 L 425,20 C 438,20 445,26 445,35 C 445,44 438,50 425,50 L 443,80 L 429,80 L 411,50 L 397,50 L 397,80 Z M 397,31 L 421,31 C 426,31 431,32 431,35 C 431,38 426,39 421,39 L 397,39 Z" 
        />
      </g>

      {/* Triangle inside the 'A' - orange is to keep! */}
      <path d="M 333,80 L 340,63 L 347,80 Z" fill="#FF5300" />

      {/* ENGENHARIA subtitle - elegant, thin, widely-spaced typography */}
      <text
        x="227.5"
        y="125"
        fontFamily="var(--font-sans, 'Plus Jakarta Sans', sans-serif)"
        fontWeight="350"
        fontSize="19"
        letterSpacing="0.55em"
        textAnchor="middle"
        fill="currentColor"
        style={{ textTransform: 'uppercase' }}
      >
        ENGENHARIA
      </text>
    </svg>
  );
}
