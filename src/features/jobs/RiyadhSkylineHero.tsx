export function RiyadhSkylineHero() {
  return (
    <div className="jobs-hero-artwork" aria-hidden="true">
      {/* Top right large radial white-to-transparent glow */}
      <div className="jobs-hero-glow" />

      {/* Skyline & curved shapes vector artwork (< 6KB) */}
      <svg
        className="jobs-hero-skyline-svg"
        viewBox="0 0 560 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMax meet"
      >
        <defs>
          {/* Vertical gradient from --lav-400 to lighter lavender */}
          <linearGradient
            id="skyline-grad"
            x1="0"
            y1="0"
            x2="0"
            y2="260"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#c492d5" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#dcbee6" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#f7eefa" stopOpacity="0.5" />
          </linearGradient>

          {/* Background depth towers gradient */}
          <linearGradient
            id="skyline-back-grad"
            x1="0"
            y1="0"
            x2="0"
            y2="260"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#dcbee6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#f7eefa" stopOpacity="0.25" />
          </linearGradient>

          {/* Ellipse bottom wave curve gradient */}
          <linearGradient
            id="curve-ellipse-grad"
            x1="0"
            y1="200"
            x2="560"
            y2="260"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#dcbee6" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#c492d5" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#dcbee6" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Distant skyline buildings for depth */}
        <g fill="url(#skyline-back-grad)">
          <rect x="50" y="130" width="46" height="130" rx="3" />
          <rect x="175" y="80" width="34" height="180" rx="2" />
          <path d="M 230 75 L 246 75 L 246 260 L 230 260 Z" />
          <rect x="365" y="95" width="42" height="165" rx="3" />
          <rect x="425" y="115" width="50" height="145" rx="2" />
        </g>

        {/* Foreground Riyadh skyline silhouette */}
        <g fill="url(#skyline-grad)">
          {/* Low-rise left commercial structures */}
          <rect x="0" y="180" width="42" height="80" rx="2" />
          <rect x="16" y="155" width="36" height="105" rx="2" />

          {/* Mid-rise stepped block */}
          <rect x="68" y="125" width="48" height="135" rx="3" />
          <rect x="76" y="115" width="32" height="10" rx="1" />

          {/* Stepped tower with spire */}
          <path d="M 126 100 L 152 100 L 152 260 L 126 260 Z" />
          <rect x="131" y="86" width="16" height="14" rx="1" />
          <line
            x1="139"
            y1="68"
            x2="139"
            y2="86"
            stroke="#c492d5"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Al Faisaliah Tower silhouette (pyramid with globe sphere) */}
          <polygon points="214,260 227,45 233,45 246,260" />
          <circle cx="230" cy="74" r="6.5" fill="#9f43b6" fillOpacity="0.85" />
          <line
            x1="230"
            y1="28"
            x2="230"
            y2="45"
            stroke="#9f43b6"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Center low connecting building */}
          <rect x="254" y="150" width="28" height="110" rx="2" />

          {/* Tall Kingdom Centre (Burj Al Mamlaka) with iconic inverted parabolic arch cut-out & skybridge */}
          <path
            fillRule="evenodd"
            d="M 288 260 
               L 294 36 
               C 304 30, 336 30, 346 36 
               L 352 260 
               Z
               M 302 44 
               C 310 44, 330 44, 338 44 
               C 334 82, 328 110, 320 120 
               C 312 110, 306 82, 302 44 
               Z"
          />

          {/* Second slim modern high-rise tower with top antenna */}
          <rect x="364" y="55" width="38" height="205" rx="3" />
          <rect x="371" y="42" width="24" height="13" rx="1" />
          <line
            x1="383"
            y1="24"
            x2="383"
            y2="42"
            stroke="#c492d5"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Angular mid-rise complex */}
          <polygon points="412,260 412,118 446,98 446,260" />

          {/* Modern office building */}
          <rect x="454" y="138" width="46" height="122" rx="3" />
          <rect x="464" y="125" width="26" height="13" rx="1" />

          {/* Right stepped building */}
          <rect x="508" y="165" width="52" height="95" rx="2" />
        </g>

        {/* Wide low-opacity ellipse curve rising from the bottom edge (~55% opacity) */}
        <path
          d="M -20 260 C 130 210, 370 210, 580 260 Z"
          fill="url(#curve-ellipse-grad)"
        />
        <path
          d="M -20 260 C 140 228, 390 228, 580 260 Z"
          fill="#faf9ff"
          fillOpacity="0.45"
        />

        {/* 2 to 3 four-point sparkle stars in var(--lav-500) (#9f43b6) at ~70% opacity */}
        <g fill="#9f43b6" fillOpacity="0.7">
          {/* Star 1: Sky above Al Faisaliah */}
          <path
            className="skyline-sparkle-star"
            d="M 230 10 Q 230 20 220 20 Q 230 20 230 30 Q 230 20 240 20 Q 230 20 230 10 Z"
          />

          {/* Star 2: Upper sky above right towers */}
          <path
            className="skyline-sparkle-star"
            d="M 442 26 Q 442 34 434 34 Q 442 34 442 42 Q 442 34 450 34 Q 442 34 442 26 Z"
          />

          {/* Star 3: Left sky above mid-rise */}
          <path
            className="skyline-sparkle-star"
            d="M 112 40 Q 112 47 105 47 Q 112 47 112 54 Q 112 47 119 47 Q 112 47 112 40 Z"
          />
        </g>
      </svg>
    </div>
  );
}

