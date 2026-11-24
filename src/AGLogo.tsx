import React from 'react';

export interface AGLogoProps extends React.SVGProps<SVGSVGElement> {
  variant?: 'pixel' | 'antenna' | 'monoline';
  size?: number | string;
  accentColor?: string;
  className?: string;
  withGlow?: boolean;
}

/**
 * AGLogo - Official Tech Monogram for Abdallah Gomaa's Portfolio
 * Precision 100% Pixel Grid (Modular 8-Bit) + Floating Pixel-Dot above A.
 * Centered optically with balanced padding and zero vertical drift.
 */
export const AGLogo: React.FC<AGLogoProps> = ({
  variant = 'pixel',
  size = 36,
  accentColor = '#f05246',
  className = '',
  withGlow = false,
  ...props
}) => {
  if (variant === 'monoline') {
    return (
      <svg
        viewBox="0 0 100 80"
        width={size}
        height={typeof size === 'number' ? (size * 80) / 100 : undefined}
        className={`inline-block flex-shrink-0 ${className}`}
        fill="none"
        {...props}
      >
        <g transform="translate(4, 2)">
          <circle cx="22" cy="8" r="3.5" fill={accentColor} />
          <path
            d="M 22 20 L 6 68 M 22 20 L 38 68 M 12 50 L 32 50"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <g transform="translate(50, 6)">
          <path
            d="M 38 28 L 28 14 L 14 14 L 4 28 L 4 54 L 14 64 L 28 64 L 38 52 L 38 38 L 20 38"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="20"
            y1="38"
            x2="28"
            y2="38"
            stroke={accentColor}
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  // 100% Unified Pixel Grid (Optically Centered in viewBox 0 0 84 62)
  return (
    <svg
      viewBox="0 0 84 62"
      width={size}
      height={typeof size === 'number' ? (size * 62) / 84 : undefined}
      className={`inline-block flex-shrink-0 transition-transform ${className}`}
      fill="currentColor"
      {...props}
    >
      <defs>
        {withGlow && (
          <filter id="agNeon" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="2.5" floodColor={accentColor} floodOpacity="0.6" />
          </filter>
        )}
      </defs>

      <g transform="translate(-4, 1)">
        {/* ==================== LETTER A (PIXELATED) ==================== */}
        {/* Floating Pixel Dot above A */}
        <rect
          x="20"
          y="2"
          width="4"
          height="4"
          fill={accentColor}
          filter={withGlow ? 'url(#agNeon)' : undefined}
        />

        {/* A Head Peak */}
        <rect x="16" y="10" width="12" height="4" />

        {/* A Shoulders */}
        <rect x="12" y="14" width="4" height="4" />
        <rect x="28" y="14" width="4" height="4" />

        {/* A Upper Body */}
        <rect x="12" y="18" width="4" height="12" />
        <rect x="28" y="18" width="4" height="12" />

        {/* A Crossbar */}
        <rect
          x="12"
          y="30"
          width="20"
          height="4"
          fill={accentColor}
          filter={withGlow ? 'url(#agNeon)' : undefined}
        />

        {/* A Legs */}
        <rect x="8" y="34" width="4" height="24" />
        <rect x="32" y="34" width="4" height="24" />

        {/* ==================== LETTER G (PIXELATED) ==================== */}
        <rect x="56" y="10" width="24" height="4" />
        <rect x="52" y="14" width="4" height="4" />
        <rect x="80" y="14" width="4" height="4" />

        <rect x="48" y="18" width="4" height="34" />

        <rect x="52" y="52" width="4" height="4" />
        <rect x="80" y="52" width="4" height="4" />
        <rect x="56" y="54" width="24" height="4" />

        <rect x="80" y="34" width="4" height="18" />

        {/* G Crossbar */}
        <rect
          x="68"
          y="34"
          width="16"
          height="4"
          fill={accentColor}
          filter={withGlow ? 'url(#agNeon)' : undefined}
        />
      </g>
    </svg>
  );
};

export default AGLogo;
