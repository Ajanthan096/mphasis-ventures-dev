export default function CloudMigration() {
  return (
    <div className="flex items-center justify-center">
      <div className="max-w-5xl w-full">
        <svg
          viewBox="0 0 1200 600"
          className="w-full h-auto drop-shadow-lg"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background */}
          <defs>
            {/* Gradients */}
            <linearGradient id="cloudGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2e2a72" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#2e2a72" stopOpacity="0.9" />
            </linearGradient>
            
            <linearGradient id="serverGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
            
            <linearGradient id="arrowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E1542E" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#E1542E" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#E1542E" stopOpacity="0.9" />
            </linearGradient>

            {/* Animated dots for data flow */}
            <circle id="dataDot" r="4" fill="#3b82f6" opacity="0.8">
              <animate
                attributeName="opacity"
                values="0.3;1;0.3"
                dur="2s"
                repeatCount="indefinite"
              />
            </circle>
          </defs>

          {/* Left Side - On-Premise Servers */}
          <g id="onPremise">
            <text x="150" y="50" textAnchor="middle" fill="#2e2a72" fontSize="24" fontWeight="600">
              On-Premise
            </text>
            
            {/* Server Rack */}
            <g transform="translate(50, 80)">
              {/* Rack frame */}
              <rect x="0" y="0" width="200" height="320" rx="8" fill="#1e293b" opacity="0.1" />
              
              {/* Servers */}
              {[0, 1, 2, 3].map((i) => (
                <g key={i} transform={`translate(20, ${30 + i * 70})`}>
                  <rect
                    x="0"
                    y="0"
                    width="160"
                    height="50"
                    rx="4"
                    fill="url(#serverGradient)"
                  />
                  {/* Server lights */}
                  <circle cx="20" cy="25" r="4" fill="#ef4444" opacity="0.8">
                    <animate
                      attributeName="opacity"
                      values="0.4;1;0.4"
                      dur={`${1.5 + i * 0.2}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                  <circle cx="35" cy="25" r="4" fill="#22c55e" opacity="0.8">
                    <animate
                      attributeName="opacity"
                      values="0.4;1;0.4"
                      dur={`${1.3 + i * 0.2}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                  {/* Server vents */}
                  <line x1="60" y1="15" x2="140" y2="15" stroke="#334155" strokeWidth="2" />
                  <line x1="60" y1="25" x2="140" y2="25" stroke="#334155" strokeWidth="2" />
                  <line x1="60" y1="35" x2="140" y2="35" stroke="#334155" strokeWidth="2" />
                </g>
              ))}
            </g>

            {/* Labels */}
            <text x="150" y="440" textAnchor="middle" fill="#E1542E" fontSize="14">
              Legacy Infrastructure
            </text>
            <text x="150" y="460" textAnchor="middle" fill="#E1542E" fontSize="12">
              High Maintenance
            </text>
          </g>

          {/* Migration Arrow with Data Flow */}
          <g id="migration">
            {/* Main arrow path */}
            <defs>
              <path
                id="arrowPath"
                d="M 280 250 Q 600 200, 920 250"
                fill="none"
              />
            </defs>
            
            {/* Arrow line */}
            <path
              d="M 280 250 Q 600 200, 920 250"
              fill="none"
              stroke="url(#arrowGradient)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            
            {/* Arrow head */}
            <polygon
              points="920,250 900,240 900,260"
              fill="#c74326"
            />
            
            {/* Animated data dots */}
            {[0, 1, 2, 3, 4].map((i) => (
              <circle key={i} r="5" fill="#c74326">
                <animateMotion
                  dur="4s"
                  repeatCount="indefinite"
                  begin={`${i * 0.8}s`}
                >
                  <mpath href="#arrowPath" />
                </animateMotion>
                <animate
                  attributeName="r"
                  values="3;6;3"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>
            ))}

            {/* Migration label */}
            <text x="600" y="180" textAnchor="middle" fill="#2e2a72" fontSize="18" fontWeight="600">
              Seamless Migration
            </text>
            
            {/* Feature badges */}
            <g transform="translate(470, 280)">
              <rect x="0" y="0" width="120" height="28" rx="14" fill="#dbeafe" />
              <text x="60" y="19" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="500">
                Zero Downtime
              </text>
            </g>
            
            <g transform="translate(610, 280)">
              <rect x="0" y="0" width="100" height="28" rx="14" fill="#dcfce7" />
              <text x="50" y="19" textAnchor="middle" fill="#166534" fontSize="12" fontWeight="500">
                Encrypted
              </text>
            </g>
          </g>

          {/* Right Side - Cloud Infrastructure */}
          <g id="cloud">
            <text x="1050" y="50" textAnchor="middle" fill="#2e2a72" fontSize="24" fontWeight="600">
              Cloud
            </text>
            
            {/* Cloud shape */}
            <g transform="translate(920, 100)">
              <path
                d="M 80 60 Q 60 30, 100 30 Q 110 10, 140 20 Q 170 15, 180 40 Q 210 40, 210 70 Q 210 100, 180 100 L 100 100 Q 70 100, 70 70 Q 70 60, 80 60"
                fill="#2e2a72"
                opacity="1"
              >
                <animate
                  attributeName="d"
                  values="M 80 60 Q 60 30, 100 30 Q 110 10, 140 20 Q 170 15, 180 40 Q 210 40, 210 70 Q 210 100, 180 100 L 100 100 Q 70 100, 70 70 Q 70 60, 80 60;
                          M 80 58 Q 62 32, 100 28 Q 112 12, 140 18 Q 168 13, 180 38 Q 212 42, 212 72 Q 212 98, 180 102 L 100 102 Q 68 98, 68 68 Q 68 58, 80 58;
                          M 80 60 Q 60 30, 100 30 Q 110 10, 140 20 Q 170 15, 180 40 Q 210 40, 210 70 Q 210 100, 180 100 L 100 100 Q 70 100, 70 70 Q 70 60, 80 60"
                  dur="6s"
                  repeatCount="indefinite"
                />
              </path>
              
              {/* Cloud services icons */}
              <g transform="translate(105, 50)">
                {/* Compute */}
                <circle cx="20" cy="15" r="12" fill="white" opacity="0.9" />
                <rect x="14" y="10" width="12" height="10" rx="1" fill="#2563eb" />
                
                {/* Storage */}
                <circle cx="70" cy="15" r="12" fill="white" opacity="0.9" />
                <ellipse cx="70" cy="12" rx="7" ry="3" fill="#2563eb" />
                <path d="M 63 12 L 63 18 Q 63 21, 70 21 Q 77 21, 77 18 L 77 12" fill="#2563eb" />
                <ellipse cx="70" cy="18" rx="7" ry="3" fill="#1d4ed8" />
                
                {/* Network */}
                <circle cx="120" cy="15" r="12" fill="white" opacity="0.9" />
                <circle cx="115" cy="12" r="3" fill="#2563eb" />
                <circle cx="125" cy="12" r="3" fill="#2563eb" />
                <circle cx="115" cy="20" r="3" fill="#2563eb" />
                <circle cx="125" cy="20" r="3" fill="#2563eb" />
                <line x1="115" y1="12" x2="125" y2="12" stroke="#2563eb" strokeWidth="1.5" />
                <line x1="115" y1="20" x2="125" y2="20" stroke="#2563eb" strokeWidth="1.5" />
                <line x1="115" y1="12" x2="115" y2="20" stroke="#2563eb" strokeWidth="1.5" />
                <line x1="125" y1="12" x2="125" y2="20" stroke="#2563eb" strokeWidth="1.5" />
              </g>
            </g>

            {/* Cloud benefits */}
            <g transform="translate(920, 220)">
              {/* Benefit cards */}
              {[
                { y: 0, icon: "↗", label: "Scalability", color: "#dbeafe" },
                { y: 60, icon: "⚡", label: "Performance", color: "#fef3c7" },
                { y: 120, icon: "🔒", label: "Security", color: "#dcfce7" },
                { y: 180, icon: "💰", label: "Cost Efficient", color: "#e0e7ff" }
              ].map((benefit, i) => (
                <g key={i} transform={`translate(0, ${benefit.y})`}>
                  <rect
                    x="0"
                    y="0"
                    width="240"
                    height="45"
                    rx="8"
                    fill={benefit.color}
                    opacity="0.8"
                  >
                    <animate
                      attributeName="opacity"
                      values="0.6;0.9;0.6"
                      dur={`${3 + i * 0.5}s`}
                      repeatCount="indefinite"
                    />
                  </rect>
                  <text x="20" y="28" fontSize="20">
                    {benefit.icon}
                  </text>
                  <text x="55" y="29" fill="#1e293b" fontSize="16" fontWeight="500">
                    {benefit.label}
                  </text>
                </g>
              ))}
            </g>
          </g>

          {/* Bottom stats */}
          <g id="stats" transform="translate(300, 500)">
            {[
              { label: "99.9% Uptime", value: "SLA" },
              { label: "3x Faster", value: "Speed" },
              { label: "60% Savings", value: "Cost" }
            ].map((stat, i) => (
              <g key={i} transform={`translate(${i * 200}, 0)`}>
                <rect x="0" y="0" width="180" height="70" rx="8" fill="white" opacity="0.6" />
                <text x="90" y="30" textAnchor="middle" fill="#2e2a72" fontSize="20" fontWeight="600">
                  {stat.label}
                </text>
                <text x="90" y="55" textAnchor="middle" fill="#64748b" fontSize="14">
                  {stat.value}
                </text>
              </g>
            ))}
          </g>
        </svg>

        <div className="mt-8 text-center text-slate-500">
          <p>Modern infrastructure for modern businesses</p>
        </div>
      </div>
    </div>
  );
}
