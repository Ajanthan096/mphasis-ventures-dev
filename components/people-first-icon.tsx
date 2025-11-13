export function PeopleFirstIcon() {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="purpleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#2e2a72', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#4a4694', stopOpacity: 1 }} />
        </linearGradient>
        
        <linearGradient id="orangeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#E1542E', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#f57350', stopOpacity: 1 }} />
        </linearGradient>
      </defs>

      {/* Central heart symbol */}
      <path
        d="M 200 180 C 200 160 185 145 165 145 C 145 145 130 160 130 180 C 130 180 130 185 135 195 L 200 250 L 265 195 C 270 185 270 180 270 180 C 270 160 255 145 235 145 C 215 145 200 160 200 180 Z"
        fill="url(#orangeGradient)"
      />

      {/* Center person */}
      <g transform="translate(200, 120)">
        <circle cx="0" cy="0" r="20" fill="url(#purpleGradient)" />
        <path
          d="M -25 25 C -25 25 -20 20 0 20 C 20 20 25 25 25 25 L 20 55 C 20 60 15 65 0 65 C -15 65 -20 60 -20 55 Z"
          fill="url(#purpleGradient)"
        />
      </g>

      {/* Left person */}
      <g transform="translate(100, 200)">
        <circle cx="0" cy="0" r="18" fill="#E1542E" />
        <path
          d="M -22 22 C -22 22 -18 18 0 18 C 18 18 22 22 22 22 L 18 50 C 18 55 13 58 0 58 C -13 58 -18 55 -18 50 Z"
          fill="#E1542E"
        />
      </g>

      {/* Right person */}
      <g transform="translate(300, 200)">
        <circle cx="0" cy="0" r="18" fill="#2e2a72" />
        <path
          d="M -22 22 C -22 22 -18 18 0 18 C 18 18 22 22 22 22 L 18 50 C 18 55 13 58 0 58 C -13 58 -18 55 -18 50 Z"
          fill="#2e2a72"
        />
      </g>

      {/* Bottom left person */}
      <g transform="translate(130, 290)">
        <circle cx="0" cy="0" r="16" fill="#4a4694" />
        <path
          d="M -20 20 C -20 20 -16 16 0 16 C 16 16 20 20 20 20 L 16 45 C 16 50 11 53 0 53 C -11 53 -16 50 -16 45 Z"
          fill="#4a4694"
        />
      </g>

      {/* Bottom right person */}
      <g transform="translate(270, 290)">
        <circle cx="0" cy="0" r="16" fill="#f57350" />
        <path
          d="M -20 20 C -20 20 -16 16 0 16 C 16 16 20 20 20 20 L 16 45 C 16 50 11 53 0 53 C -11 53 -16 50 -16 45 Z"
          fill="#f57350"
        />
      </g>

      {/* Connecting lines forming a circle */}
      <circle
        cx="200"
        cy="220"
        r="130"
        stroke="#E1542E"
        strokeWidth="2"
        strokeDasharray="8 8"
        fill="none"
        opacity="0.3"
      />

      {/* Connection lines between people */}
      <line x1="200" y1="185" x2="118" y2="218" stroke="#2e2a72" strokeWidth="2" opacity="0.2" />
      <line x1="200" y1="185" x2="282" y2="218" stroke="#2e2a72" strokeWidth="2" opacity="0.2" />
      <line x1="118" y1="258" x2="146" y2="306" stroke="#2e2a72" strokeWidth="2" opacity="0.2" />
      <line x1="282" y1="258" x2="254" y2="306" stroke="#2e2a72" strokeWidth="2" opacity="0.2" />
      <line x1="146" y1="343" x2="254" y2="343" stroke="#2e2a72" strokeWidth="2" opacity="0.2" />
    </svg>
  );
}
