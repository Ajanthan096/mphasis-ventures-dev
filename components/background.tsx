export function Background() {
  return (
    <div className="absolute inset-0 opacity-10">
      <svg
        className="h-full w-full"
       
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        opacity="1"
      >
        <defs>
          <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#f8f8f8', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#ffffff', stopOpacity: 1 }} />
          </linearGradient>
        </defs>

        {/* Base background */}
        <rect width="1200" height="800" fill="url(#bgGradient)" />

        {/* Organic blob shapes */}
        {/* Large purple blob - top right */}
        <path
          d="M 1200 0 C 1200 0 1100 -50 950 50 C 800 150 750 200 650 280 C 550 360 500 420 600 500 C 700 580 900 550 1050 450 C 1200 350 1200 200 1200 0 Z"
          fill="#2e2a72"
          opacity="0.95"
        />

        {/* Light purple/lavender blob - left side */}
        <path
          d="M 0 0 C 150 0 200 100 220 200 C 240 300 200 400 150 500 C 100 600 50 650 0 700 L 0 0 Z"
          fill="#e8d5e0"
          opacity="0.6"
        />

        {/* Coral/orange accent blob - bottom right */}
        <path
          d="M 1200 800 C 1200 700 1150 650 1050 620 C 950 590 850 600 800 650 C 750 700 780 750 850 780 C 920 810 1100 820 1200 800 Z"
          fill="#f5c8b8"
          opacity="0.7"
        />

        {/* Gray blob - bottom left */}
        <path
          d="M 0 800 C 0 750 50 700 120 680 C 190 660 250 670 280 720 C 310 770 280 800 200 800 C 120 800 0 800 0 800 Z"
          fill="#b8b8c0"
          opacity="0.5"
        />

        {/* White organic shape with orange outline */}
        

        {/* Small accent blob - middle area */}
        <ellipse
          cx="600"
          cy="600"
          rx="120"
          ry="100"
          fill="#9d8ba8"
          opacity="0.4"
          transform="rotate(-25 600 600)"
        />

        {/* Additional soft purple blob */}
        <path
          d="M 850 550 C 900 500 980 480 1050 520 C 1120 560 1140 640 1100 710 C 1060 780 980 800 900 770 C 820 740 800 680 800 620 C 800 590 820 580 850 550 Z"
          fill="#d4c5e8"
          opacity="0.5"
        />

        {/* Curved accent line */}
        
      </svg>
    </div>
  );
}