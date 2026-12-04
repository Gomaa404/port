import React from 'react';

interface BrushUnderlineProps {
  thick?: boolean;
}

/**
 * Shared coral (#f05246) hand-drawn SVG brush underline used consistently
 * under highlighted words across all page and section headings.
 */
export const BrushUnderline: React.FC<BrushUnderlineProps> = ({ thick = false }) => (
  <svg
    viewBox="0 0 220 18"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={`pointer-events-none absolute inset-x-0 z-0 w-full ${
      thick ? '-bottom-1.5 sm:-bottom-2 h-3.5 sm:h-4' : '-bottom-1 h-3'
    }`}
  >
    <path
      d={thick ? 'M 4 11 Q 110 4 216 10' : 'M 4 11 Q 110 5 216 10'}
      fill="none"
      stroke="#f05246"
      strokeWidth={thick ? '8' : '6'}
      strokeLinecap="round"
    />
  </svg>
);

interface SectionEyebrowProps {
  label: string;
  isDark?: boolean;
  isAr?: boolean;
  className?: string;
}

/**
 * Unified section/page eyebrow badge matching the exact sitewide design language.
 */
export const SectionEyebrow: React.FC<SectionEyebrowProps> = ({
  label,
  isDark = true,
  isAr = true,
  className = 'mb-4',
}) => (
  <div
    className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none ${
      isDark ? 'bg-[#121217]' : 'bg-[#f2e9d6]'
    } ${className}`}
  >
    <span className="w-2 h-2 rounded-full bg-[#f05246] animate-pulse shrink-0" />
    <span
      className={`${
        isAr ? 'font-cairo font-semibold' : 'font-mono font-semibold'
      } text-[12px] sm:text-[13px] uppercase tracking-wider ${
        isDark ? 'text-white' : 'text-[#f05246]'
      }`}
    >
      {label}
    </span>
  </div>
);

interface SubpageHeroHeaderProps {
  eyebrow: string;
  backLabel: string;
  onBack: () => void;
  titleLine1: string;
  titleHighlight: string;
  subtitle: string;
  isDark: boolean;
  isAr: boolean;
  compactBottom?: boolean;
}

/**
 * Unified subpage hero masthead ensuring identical typography, coral brush accent,
 * eyebrow badge, and Back button styling across every page in the app.
 */
export const SubpageHeroHeader: React.FC<SubpageHeroHeaderProps> = ({
  eyebrow,
  backLabel,
  onBack,
  titleLine1,
  titleHighlight,
  subtitle,
  isDark,
  isAr,
  compactBottom = false,
}) => (
  <section
    className={`relative w-full px-5 sm:px-10 md:px-[72px] lg:px-20 xl:px-24 pt-20 sm:pt-28 ${
      compactBottom ? 'pb-10 lg:pb-14' : 'pb-14 lg:pb-18'
    } overflow-hidden`}
  >
    <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 pb-3 mb-6 sm:mb-7">
      <SectionEyebrow label={eyebrow} isDark={isDark} isAr={isAr} className="mb-0" />

      <button
        type="button"
        onClick={onBack}
        className={`flex items-center gap-2 px-4 py-1.5 rounded-none border border-transparent active:border-white active:ring-2 active:ring-white hover:text-[#f05246] transition-colors cursor-pointer text-xs sm:text-sm font-mono shadow-none shrink-0 ${
          isDark ? 'bg-[#121217] text-[#f1f1ef]' : 'bg-[#f2e9d6] text-[#161619]'
        }`}
      >
        <span>{backLabel}</span>
        <span>{isAr ? '↖' : '↗'}</span>
      </button>
    </div>

    <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 lg:gap-14">
      <h1
        className={`${
          isAr ? 'font-cairo font-black' : 'font-sans font-black'
        } text-[34px] sm:text-[58px] lg:text-[66px] leading-[1.12] tracking-tight select-none ${
          isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
        }`}
      >
        <span className="block">{titleLine1}</span>
        <span className="relative inline-block pb-1 mt-1">
          <span className="relative z-10 text-[#f05246]">{titleHighlight}</span>
          <BrushUnderline thick />
        </span>
      </h1>

      <p
        className={`max-w-[480px] ${
          isAr ? 'font-cairo' : 'font-sans'
        } text-base sm:text-lg lg:text-[19px] leading-relaxed ${
          isDark ? 'text-[#b8b8b2]' : 'text-[#4e4a42]'
        }`}
      >
        {subtitle}
      </p>
    </div>
  </section>
);
