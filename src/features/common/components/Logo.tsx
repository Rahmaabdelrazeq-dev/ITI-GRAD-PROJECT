import { useState } from "react";

const ItiHiveLogo: React.FC<{ className?: string; forceWhite?: boolean }> = ({
  className = '',
  forceWhite = false
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // اللون حسب الـ prop
  const mainColor = forceWhite ? "#ffffff" : "#991b1b";
  const hiveColor = forceWhite ? "#ffffff" : "#7f1d1d";
  const textDotColor = forceWhite ? "#ffffff" : "#991b1b";

  return (
    <div
      className={`inline-flex items-center cursor-pointer ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >

      {/* HEXAGON ANIMATION */}
      <div className="relative w-11 h-11">
        <svg viewBox="0 0 100 100" className="w-full h-full">

          {/* outer hexagons */}
          {[
            { x: 50, y: 22, rotation: 0, delay: 0 },
            { x: 70, y: 35, rotation: 60, delay: 0.1 },
            { x: 70, y: 65, rotation: 120, delay: 0.2 },
            { x: 50, y: 78, rotation: 180, delay: 0.3 },
            { x: 30, y: 65, rotation: 240, delay: 0.4 },
            { x: 30, y: 35, rotation: 300, delay: 0.5 }
          ].map((hex, index) => (
            <g key={index}>
              <polygon
                points="50,42 58,47 58,57 50,62 42,57 42,47"
                fill="none"
                stroke={mainColor}
                strokeWidth="2.5"
                className="transition-all duration-500"
                style={{
                  transform: `translate(${hex.x - 50}px, ${hex.y - 50}px) rotate(${hex.rotation}deg)`,
                  transformOrigin: '50px 50px',
                  opacity: isHovered ? 1 : 0.6,
                  animation: `rotate 3s ease-in-out ${hex.delay}s infinite`
                }}
              />
            </g>
          ))}

          {/* center hex */}
          <polygon
            points="50,35 62,42 62,58 50,65 38,58 38,42"
            fill={mainColor}
            className="transition-all duration-500"
            style={{
              transform: isHovered ? 'scale(2.5)' : 'scale(2)',
              transformOrigin: '50px 50px'
            }}
          />

          {/* small circle + bar */}
          <g>
            <circle cx="50" cy="45" r="3.5" fill={forceWhite ? "white" : "white"} />
            <rect x="48" y="51" width="5" height="15" rx="1" fill={forceWhite ? "white" : "white"} />
          </g>
        </svg>
      </div>

      {/* TEXT */}
      <div className="flex items-center">

        {/* iti */}
        <span className="text-2xl font-bold tracking-tight">
          {['i', 't', 'i'].map((letter, index) => (
            <span
              key={index}
              className="inline-block transition-all duration-400"
              style={{
                color: mainColor,
                fontWeight: '800',
                animation: `fadeSlide 0.6s ease-out ${index * 0.12}s both`,
                transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
                transitionDelay: `${index * 0.05}s`
              }}
            >
              {letter}
            </span>
          ))}
        </span>

        {/* dot */}
        <span
          className="inline-block w-1 h-1 rounded-full mx-1 transition-all duration-300"
          style={{
            backgroundColor: textDotColor,
            transform: isHovered ? 'scale(2.5)' : 'scale(2)'
          }}
        />

        {/* Hive */}
        <span className="text-2xl font-bold tracking-tight">
          {['H', 'i', 'v', 'e'].map((letter, index) => (
            <span
              key={index}
              className="inline-block transition-all duration-400"
              style={{
                color: hiveColor,
                fontWeight: '700',
                animation: `fadeSlide 0.6s ease-out ${(index + 3) * 0.12}s both`,
                transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
                transitionDelay: `${index * 0.05}s`
              }}
            >
              {letter}
            </span>
          ))}
        </span>
      </div>

      <style>{`
        @keyframes fadeSlide {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes rotate {
          0%, 100% {
            transform: rotate(0deg);
          }
          50% {
            transform: rotate(5deg);
          }
        }
      `}</style>
    </div>
  );
};

export default ItiHiveLogo;