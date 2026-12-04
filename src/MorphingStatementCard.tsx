import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from './portfolioData';

interface MorphingStatementCardProps {
  isAr?: boolean;
  isDark?: boolean;
}

export const MorphingStatementCard: React.FC<MorphingStatementCardProps> = ({
  isAr = false,
  isDark = true,
}) => {
  const clipId = useId().replace(/:/g, '');
  const strokeColor = isDark ? '#ffffff' : '#161619';

  // Mirror accent strokes: left side in Arabic (RTL), right side in English (LTR)
  const topLines = isAr
    ? [
        { d: 'M 100 105 L 45 34', width: 6.5, delay: 0.36 },
        { d: 'M 114 92 L 104 38', width: 5.5, delay: 0.42 },
        { d: 'M 88 121 L 38 103', width: 5.5, delay: 0.48 },
      ]
    : [
        { d: 'M 400 105 L 455 34', width: 6.5, delay: 0.36 },
        { d: 'M 386 92 L 396 38', width: 5.5, delay: 0.42 },
        { d: 'M 412 121 L 462 103', width: 5.5, delay: 0.48 },
      ];

  const bottomLines = isAr
    ? [
        { d: 'M 42 446 L 84 486', width: 3.5, delay: 0.46 },
        { d: 'M 51 469 L 77 494', width: 3, delay: 0.52 },
      ]
    : [
        { d: 'M 458 446 L 416 486', width: 3.5, delay: 0.46 },
        { d: 'M 449 469 L 423 494', width: 3, delay: 0.52 },
      ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 44 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="relative shrink-0 flex items-center justify-center select-none"
    >
      <svg
        viewBox="0 0 500 520"
        className="w-[255px] min-[400px]:w-[280px] sm:w-[360px] lg:w-[445px] xl:w-[480px] h-auto overflow-visible"
        role="img"
        aria-label={isAr ? PERSONAL_INFO.name : PERSONAL_INFO.nameEn}
      >
        <defs>
          <clipPath id={`popout-clip-${clipId}`}>
            <path d="M 55 -240 H 445 V 295 A 195 195 0 0 1 55 295 Z" />
          </clipPath>
          <radialGradient id={`circle-fill-${clipId}`} cx="50%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#ff6a5c" />
            <stop offset="58%" stopColor="#f05246" />
            <stop offset="100%" stopColor="#de3c30" />
          </radialGradient>
        </defs>

        {/* Bold solid main-color circle */}
        <circle cx="250" cy="295" r="195" fill={`url(#circle-fill-${clipId})`} />

        {/* Portrait clipped cleanly inside the lower circle arc while head pops above top */}
        <image
          href={PERSONAL_INFO.heroAvatar}
          x="12"
          y="22"
          width="476"
          height="518"
          preserveAspectRatio="xMidYMid slice"
          clipPath={`url(#popout-clip-${clipId})`}
        />

        {/* Editorial ink burst lines (left in Arabic, right in English) */}
        {[...topLines, ...bottomLines].map((line, idx) => (
          <motion.path
            key={`${isAr ? 'ar' : 'en'}-${idx}`}
            d={line.d}
            stroke={strokeColor}
            strokeWidth={line.width}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.35, delay: line.delay, ease: 'easeOut' }}
          />
        ))}
      </svg>
    </motion.div>
  );
};

export default MorphingStatementCard;
