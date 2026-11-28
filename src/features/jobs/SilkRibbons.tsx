/**
 * SilkRibbons - Elegant, flowing translucent silk ribbon bundles rendered as inline SVG.
 * Designed specifically for the Splash Screen corners and Jobs Page Banner backgrounds.
 * Fully accessible (`aria-hidden="true"`) and strictly positioned behind interactive content.
 */

export function SplashRibbonsTopLeft({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`silk-ribbons silk-ribbons-splash-tl ${className}`}
      viewBox="0 0 600 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="silk-grad-magenta" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e92e85" stopOpacity="0.8" />
          <stop offset="60%" stopColor="#853bb8" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#5e46c9" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="silk-grad-pink" x1="0%" y1="20%" x2="90%" y2="80%">
          <stop offset="0%" stopColor="#ff4d9e" stopOpacity="0.75" />
          <stop offset="70%" stopColor="#b82e54" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#5e46c9" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* Main Silk Bundle */}
      <path
        d="M -40 -30 C 80 120, 240 180, 480 150 C 560 140, 590 190, 620 280"
        stroke="url(#silk-grad-magenta)"
        strokeWidth="2.2"
        strokeOpacity="0.75"
        fill="none"
      />
      <path
        d="M -30 -10 C 100 130, 250 195, 470 170 C 540 162, 575 210, 600 310"
        stroke="url(#silk-grad-pink)"
        strokeWidth="1.6"
        strokeOpacity="0.65"
        fill="none"
      />
      <path
        d="M -20 10 C 110 145, 260 210, 460 190 C 520 185, 560 230, 580 340"
        stroke="url(#silk-grad-magenta)"
        strokeWidth="1.2"
        strokeOpacity="0.55"
        fill="none"
      />
      <path
        d="M -50 -20 C 60 100, 210 160, 430 130 C 510 120, 560 170, 610 260"
        stroke="url(#silk-grad-pink)"
        strokeWidth="1.8"
        strokeOpacity="0.7"
        fill="none"
      />
      <path
        d="M -60 -40 C 40 80, 180 140, 400 110 C 490 100, 540 150, 590 230"
        stroke="url(#silk-grad-magenta)"
        strokeWidth="1.1"
        strokeOpacity="0.45"
        fill="none"
      />
      <path
        d="M -10 30 C 130 160, 270 230, 450 215 C 510 210, 540 260, 560 370"
        stroke="url(#silk-grad-pink)"
        strokeWidth="1.4"
        strokeOpacity="0.5"
        fill="none"
      />
    </svg>
  );
}

export function SplashRibbonsBottomRight({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`silk-ribbons silk-ribbons-splash-br ${className}`}
      viewBox="0 0 600 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="silk-grad-purple" x1="100%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#e92e85" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#853bb8" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#5e46c9" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="silk-grad-violet" x1="90%" y1="100%" x2="10%" y2="10%">
          <stop offset="0%" stopColor="#ff4d9e" stopOpacity="0.7" />
          <stop offset="60%" stopColor="#5e46c9" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#306ac6" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      <path
        d="M 640 530 C 520 380, 360 320, 120 350 C 40 360, 10 310, -20 220"
        stroke="url(#silk-grad-purple)"
        strokeWidth="2.4"
        strokeOpacity="0.75"
        fill="none"
      />
      <path
        d="M 630 510 C 500 370, 350 305, 130 330 C 60 338, 25 290, 0 190"
        stroke="url(#silk-grad-violet)"
        strokeWidth="1.8"
        strokeOpacity="0.65"
        fill="none"
      />
      <path
        d="M 620 490 C 490 355, 340 290, 140 310 C 80 315, 40 270, 20 160"
        stroke="url(#silk-grad-purple)"
        strokeWidth="1.3"
        strokeOpacity="0.55"
        fill="none"
      />
      <path
        d="M 650 520 C 540 400, 390 340, 170 370 C 90 380, 40 330, -10 240"
        stroke="url(#silk-grad-violet)"
        strokeWidth="2.0"
        strokeOpacity="0.7"
        fill="none"
      />
      <path
        d="M 610 470 C 470 340, 330 270, 150 285 C 90 290, 60 240, 40 130"
        stroke="url(#silk-grad-purple)"
        strokeWidth="1.1"
        strokeOpacity="0.45"
        fill="none"
      />
    </svg>
  );
}

export function BannerSilkRibbons({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`silk-ribbons silk-ribbons-banner ${className}`}
      viewBox="0 0 1200 320"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="banner-ribbon-grad-1" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#5e46c9" stopOpacity="0.02" />
          <stop offset="30%" stopColor="#853bb8" stopOpacity="0.22" />
          <stop offset="65%" stopColor="#e92e85" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#5e46c9" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id="banner-ribbon-grad-2" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#306ac6" stopOpacity="0.03" />
          <stop offset="40%" stopColor="#e92e85" stopOpacity="0.25" />
          <stop offset="75%" stopColor="#853bb8" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#306ac6" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      <path
        d="M -50 160 C 250 40, 500 280, 850 100 C 1050 -10, 1150 120, 1250 80"
        stroke="url(#banner-ribbon-grad-1)"
        strokeWidth="2.2"
        fill="none"
      />
      <path
        d="M -50 180 C 260 60, 520 300, 860 120 C 1060 10, 1160 140, 1250 100"
        stroke="url(#banner-ribbon-grad-2)"
        strokeWidth="1.6"
        fill="none"
      />
      <path
        d="M -50 200 C 270 80, 540 320, 870 140 C 1070 30, 1170 160, 1250 120"
        stroke="url(#banner-ribbon-grad-1)"
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d="M -50 140 C 240 20, 480 260, 840 80 C 1040 -30, 1140 100, 1250 60"
        stroke="url(#banner-ribbon-grad-2)"
        strokeWidth="1.4"
        fill="none"
      />
    </svg>
  );
}
