export function InnovationIntegrityIcon() {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#2e2a72', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#4a4694', stopOpacity: 1 }} />
        </linearGradient>
        
        <linearGradient id="orangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#E1542E', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#f57350', stopOpacity: 1 }} />
        </linearGradient>

        <linearGradient id="lightGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#FFC857', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#E1542E', stopOpacity: 1 }} />
        </linearGradient>
      </defs>

      {/* Shield base - representing Integrity */}
      <path
        d="M 200 80 L 280 110 L 280 190 C 280 240 250 280 200 310 C 150 280 120 240 120 190 L 120 110 Z"
        fill="url(#purpleGrad)"
        opacity="0.95"
      />

      {/* Shield inner highlight */}
      <path
        d="M 200 95 L 265 120 L 265 185 C 265 225 240 260 200 285 C 160 260 135 225 135 185 L 135 120 Z"
        fill="none"
        stroke="white"
        strokeWidth="2"
        opacity="0.3"
      />

      {/* Lightbulb - representing Innovation */}
      <g transform="translate(200, 160)">
        {/* Bulb */}
        <path
          d="M 0 -35 C -20 -35 -35 -20 -35 0 C -35 15 -25 28 -12 33 L -12 45 L 12 45 L 12 33 C 25 28 35 15 35 0 C 35 -20 20 -35 0 -35 Z"
          fill="url(#orangeGrad)"
        />
        
        {/* Bulb base */}
        <rect x="-12" y="45" width="24" height="8" rx="2" fill="#2e2a72" />
        <rect x="-10" y="53" width="20" height="6" rx="3" fill="#2e2a72" />
        
        {/* Filament */}
        <path
          d="M 0 -25 L 0 -5 M -8 -15 L 8 -15"
          stroke="#2e2a72"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Light rays */}
        <g stroke="url(#lightGrad)" strokeWidth="3" strokeLinecap="round" opacity="0.7">
          <line x1="-45" y1="-20" x2="-55" y2="-25" />
          <line x1="-42" y1="0" x2="-52" y2="0" />
          <line x1="-45" y1="20" x2="-55" y2="25" />
          
          <line x1="45" y1="-20" x2="55" y2="-25" />
          <line x1="42" y1="0" x2="52" y2="0" />
          <line x1="45" y1="20" x2="55" y2="25" />
          
          <line x1="-15" y1="-45" x2="-20" y2="-55" />
          <line x1="0" y1="-48" x2="0" y2="-58" />
          <line x1="15" y1="-45" x2="20" y2="-55" />
        </g>
      </g>

      {/* Checkmark - symbol of integrity/quality */}
      <path
        d="M 170 255 L 190 275 L 235 220"
        stroke="white"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Circular orbit lines - innovation/forward thinking */}
      <circle
        cx="200"
        cy="200"
        r="145"
        stroke="#E1542E"
        strokeWidth="2"
        strokeDasharray="10 10"
        fill="none"
        opacity="0.25"
      />

      <circle
        cx="200"
        cy="200"
        r="160"
        stroke="#2e2a72"
        strokeWidth="1.5"
        strokeDasharray="5 5"
        fill="none"
        opacity="0.2"
      />

      {/* Decorative dots */}
      <circle cx="90" cy="140" r="4" fill="#E1542E" opacity="0.6" />
      <circle cx="310" cy="140" r="4" fill="#E1542E" opacity="0.6" />
      <circle cx="90" cy="260" r="4" fill="#2e2a72" opacity="0.6" />
      <circle cx="310" cy="260" r="4" fill="#2e2a72" opacity="0.6" />
    </svg>
  );
}
