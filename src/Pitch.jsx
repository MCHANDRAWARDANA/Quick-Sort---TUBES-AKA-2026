import React from "react";
export default function Pitch() {
  return (
    <svg className="pitch" viewBox="0 0 510 218" aria-hidden="true">
      <defs>
        <linearGradient id="field" x2="0.8" y2="1">
          <stop stopColor="#1a765a" />
          <stop offset="1" stopColor="#084231" />
        </linearGradient>
        <pattern
          id="stripe"
          width="100"
          height="200"
          patternUnits="userSpaceOnUse"
        >
          <rect width="50" height="200" fill="#79ec87" opacity=".07" />
        </pattern>
        <pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1" fill="#adffb9" opacity=".22" />
        </pattern>
      </defs>
      <rect width="510" height="218" fill="url(#dots)" />
      <g transform="matrix(.81 -.25 .68 .6 35 110)">
        <rect
          y="11"
          width="400"
          height="200"
          rx="9"
          fill="#062d27"
          stroke="#297b58"
        />
        <rect
          width="400"
          height="200"
          rx="9"
          fill="url(#field)"
          stroke="#72cf96"
        />
        <rect width="400" height="200" rx="9" fill="url(#stripe)" />
        <g stroke="#a6efad" opacity=".75" strokeWidth="1.6" fill="none">
          <path d="M12 12H388V188H12ZM200 12V188M12 48H68V152H12M388 48H332V152H388M12 75H32V125H12M388 75H368V125H388" />
          <circle cx="200" cy="100" r="34" />
          <circle cx="200" cy="100" r="2" />
          <path d="M68 78Q89 100 68 122M332 78Q311 100 332 122" />
        </g>
      </g>
      <path
        d="M158 143 Q178 72 261 98 T381 88"
        fill="none"
        stroke="#cbff7b"
        strokeDasharray="5 5"
        strokeWidth="2"
      />
      {[
        [158, 143, 85],
        [261, 98, 91],
        [381, 88, 88],
        [279, 158],
        [330, 56],
        [220, 142],
        [373, 121],
        [125, 111],
        [193, 90],
      ].map(([x, y, r]) => (
        <g key={x} transform={"translate(" + x + " " + y + ")"}>
          <ellipse
            rx={r ? 17 : 9}
            ry={r ? 8 : 5}
            fill="#caff8d"
            opacity=".25"
          />
          <circle
            r={r ? 6 : 4}
            fill={r ? "#caff75" : "#e4fbe9"}
            stroke="#104737"
            strokeWidth="1.8"
          />
          {r && (
            <>
              <path d="M0 -6V-23" stroke="#ccff88" strokeDasharray="3 2" />
              <rect
                x="-21"
                y="-53"
                width="42"
                height="31"
                rx="9"
                fill={r === 91 ? "#c0fc72" : "#10382c"}
                stroke="#c0fc72"
              />
              <text
                y="-32"
                textAnchor="middle"
                fontSize="16"
                fontWeight="800"
                fill={r === 91 ? "#10382c" : "#c0fc72"}
              >
                {r}
              </text>
            </>
          )}
        </g>
      ))}
    </svg>
  );
}
