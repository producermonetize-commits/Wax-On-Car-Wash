
import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

const Logo: React.FC<LogoProps> = ({ className = "", size = 120 }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg
        viewBox="0 0 512 512"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-xl"
      >
        {/* Background Circle */}
        <circle cx="256" cy="256" r="250" fill="#1A2B3C" />
        
        {/* Outer Gold Ring */}
        <circle cx="256" cy="256" r="240" stroke="#C5A059" strokeWidth="2" />
        
        {/* Inner Gold Ring */}
        <circle cx="256" cy="256" r="200" stroke="#C5A059" strokeWidth="1" opacity="0.5" />

        {/* Top Curved Text: WASH - WAX - POLISH */}
        <path id="topCurve" d="M 60 256 A 196 196 0 0 1 452 256" fill="transparent" />
        <text className="font-bold uppercase tracking-[0.25em]" fill="white" fontSize="22">
          <textPath href="#topCurve" startOffset="50%" textAnchor="middle">
            WASH - WAX - POLISH
          </textPath>
        </text>

        {/* Main Brand: WAX-ON */}
        <text
          x="50%"
          y="225"
          dominantBaseline="middle"
          textAnchor="middle"
          fill="white"
          className="font-black"
          fontSize="100"
          letterSpacing="-0.04em"
        >
          WAX-ON
        </text>

        {/* Gold Divider Line */}
        <line x1="100" y1="265" x2="412" y2="265" stroke="#C5A059" strokeWidth="3" />

        {/* Subtitles: AUTO DETAILING CAR WASH */}
        <text
          x="50%"
          y="315"
          dominantBaseline="middle"
          textAnchor="middle"
          fill="white"
          className="font-bold uppercase tracking-[0.15em]"
          fontSize="34"
        >
          AUTO DETAILING
        </text>
        <text
          x="50%"
          y="365"
          dominantBaseline="middle"
          textAnchor="middle"
          fill="white"
          className="font-bold uppercase tracking-[0.25em]"
          fontSize="42"
        >
          CAR WASH
        </text>

        {/* Bottom Curved Text: LEAVE THE DIRT BEHIND */}
        <path id="bottomCurve" d="M 60 256 A 196 196 0 0 0 452 256" fill="transparent" />
        <text className="font-bold uppercase tracking-[0.12em]" fill="white" fontSize="24">
          <textPath href="#bottomCurve" startOffset="50%" textAnchor="middle" side="right">
            LEAVE THE DIRT BEHIND
          </textPath>
        </text>
      </svg>
    </div>
  );
};

export default Logo;
