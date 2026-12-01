import React from 'react';

interface SpiderProps {
  size?: number;
}

export const Spider: React.FC<SpiderProps> = ({ size = 32 }) => {
  return (
    <div
      className="relative flex items-center justify-center pointer-events-none select-none transition-transform duration-100"
      style={{ width: size, height: size }}
    >
      {/* Realistic Soft Drop Shadow on the Cobblestone Path */}
      <div
        className="absolute w-4/5 h-4/5 rounded-full bg-black/35 blur-xs"
        style={{ transform: 'translate(1.5px, 2.5px) scaleY(0.85)' }}
      />

      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10"
      >
        {/* Left Leg 1 (Front Left) */}
        <path
          d="M 40 40 Q 22 18 10 26 Q 4 34 2 44"
          stroke="#9a3412"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M 40 40 Q 22 18 10 26"
          stroke="#ea580c"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Left Leg 2 (Mid-Front Left) */}
        <path
          d="M 38 46 Q 16 38 8 50 Q 4 60 2 68"
          stroke="#9a3412"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M 38 46 Q 16 38 8 50"
          stroke="#ea580c"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Left Leg 3 (Mid-Back Left) */}
        <path
          d="M 39 53 Q 18 64 12 78 Q 8 86 6 94"
          stroke="#9a3412"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M 39 53 Q 18 64 12 78"
          stroke="#ea580c"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Left Leg 4 (Back Left) */}
        <path
          d="M 42 60 Q 28 80 22 92 Q 18 97 14 100"
          stroke="#9a3412"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Right Leg 1 (Front Right) */}
        <path
          d="M 60 40 Q 78 18 90 26 Q 96 34 98 44"
          stroke="#9a3412"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M 60 40 Q 78 18 90 26"
          stroke="#ea580c"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Right Leg 2 (Mid-Front Right) */}
        <path
          d="M 62 46 Q 84 38 92 50 Q 96 60 98 68"
          stroke="#9a3412"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M 62 46 Q 84 38 92 50"
          stroke="#ea580c"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Right Leg 3 (Mid-Back Right) */}
        <path
          d="M 61 53 Q 82 64 88 78 Q 92 86 94 94"
          stroke="#9a3412"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M 61 53 Q 82 64 88 78"
          stroke="#ea580c"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Right Leg 4 (Back Right) */}
        <path
          d="M 58 60 Q 72 80 78 92 Q 82 97 86 100"
          stroke="#9a3412"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Small Pedipalps (Front Feelers) */}
        <path d="M 46 32 Q 43 24 38 22" stroke="#b45309" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 54 32 Q 57 24 62 22" stroke="#b45309" strokeWidth="2.5" strokeLinecap="round" />

        {/* Cephalothorax (Head & Thorax Carapace) */}
        <ellipse
          cx="50"
          cy="38"
          rx="12"
          ry="11"
          fill="#c2410c"
          stroke="#7c2d12"
          strokeWidth="2"
        />
        {/* Carapace Highlight */}
        <ellipse cx="48" cy="35" rx="7" ry="5" fill="#ea580c" />

        {/* Abdomen (Natural Orb-Weaver Shape with Markings) */}
        <ellipse
          cx="50"
          cy="62"
          rx="16"
          ry="19"
          fill="#b45309"
          stroke="#78350f"
          strokeWidth="2.5"
        />
        {/* Abdomen 3D Shading */}
        <ellipse cx="49" cy="59" rx="13" ry="15" fill="#d97706" />

        {/* Garden Orb-Weaver Dorsal Pattern */}
        <path
          d="M 50 48 L 50 76 M 44 54 L 56 54 M 43 62 L 57 62 M 45 70 L 55 70"
          stroke="#fef08a"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Realistic Cluster of 8 Eyes */}
        <circle cx="45" cy="32" r="1.8" fill="#1e293b" />
        <circle cx="55" cy="32" r="1.8" fill="#1e293b" />
        <circle cx="48" cy="30" r="1.4" fill="#1e293b" />
        <circle cx="52" cy="30" r="1.4" fill="#1e293b" />
        <circle cx="43" cy="34" r="1.3" fill="#1e293b" />
        <circle cx="57" cy="34" r="1.3" fill="#1e293b" />
        <circle cx="47" cy="34" r="1.5" fill="#fef08a" />
        <circle cx="53" cy="34" r="1.5" fill="#fef08a" />

        {/* Eye Shine */}
        <circle cx="44.5" cy="31.5" r="0.6" fill="#ffffff" />
        <circle cx="54.5" cy="31.5" r="0.6" fill="#ffffff" />
      </svg>
    </div>
  );
};
