import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowUpLeft } from 'lucide-react';
import { BrushUnderline, SectionEyebrow } from './components/SectionHeading';
import {
  SHOWCASE_SNAPSHOT_ROW_ONE,
  SHOWCASE_SNAPSHOT_ROW_TWO,
  ShowcaseSnapshot,
  ServicePricingPlan,
} from './portfolioData';

interface ShowcaseBridgeSectionProps {
  sectionId?: string;
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
  onSelectPlanAndScroll: (planId: ServicePricingPlan['id']) => void;
}

interface SnapshotTileProps {
  shot: ShowcaseSnapshot;
  isDark: boolean;
  isAr: boolean;
  onPick: (planId: ServicePricingPlan['id']) => void;
}

const SnapshotTile: React.FC<SnapshotTileProps> = ({
  shot,
  isDark,
  isAr,
  onPick,
}) => {
  return (
    <button
      type="button"
      onClick={() => onPick(shot.planId)}
      dir={isAr ? 'rtl' : 'ltr'}
      className={`group relative w-[270px] sm:w-[340px] lg:w-[380px] shrink-0 text-start transition-colors duration-200 border cursor-pointer overflow-hidden ${
        isDark
          ? 'bg-[#111113] border-white/[0.09] hover:border-[#f05246]'
          : 'bg-[#fffdf8] border-[#161619]/[0.1] hover:border-[#f05246]'
      }`}
    >
      {/* Clean Minimal Browser Header */}
      <div
        dir="ltr"
        className={`flex items-center justify-between gap-2 px-3 py-2 border-b text-[11px] font-mono ${
          isDark
            ? 'border-white/[0.06] bg-black/40 text-[#b8b8b2]'
            : 'border-[#161619]/[0.06] bg-[#FAF4E6]/70 text-[#4e4a42]'
        }`}
      >
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2 h-2 rounded-full bg-[#f05246]" />
          <span
            className={`w-2 h-2 rounded-full ${
              isDark ? 'bg-white/25' : 'bg-[#161619]/20'
            }`}
          />
          <span
            className={`w-2 h-2 rounded-full ${
              isDark ? 'bg-white/15' : 'bg-[#161619]/10'
            }`}
          />
        </div>
        <span className="truncate font-medium">
          {shot.title} • {isAr ? shot.screenAr : shot.screenEn}
        </span>
        <span className="text-[#f05246] font-semibold shrink-0">{shot.num}</span>
      </div>

      {/* Real Screenshot from public/projects/ */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/10">
        <img
          src={shot.image}
          alt={`${shot.title} — ${shot.screenEn}`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />

        {/* Action Pill Shown on Hover/Focus */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 opacity-90 sm:opacity-0 sm:translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#161619]/90 text-white text-[11px] font-medium">
            <span>{isAr ? 'اطلب تصميماً مشابهاً' : 'Request similar build'}</span>
            {isAr ? (
              <ArrowUpLeft size={12} className="text-[#f05246]" />
            ) : (
              <ArrowUpRight size={12} className="text-[#f05246]" />
            )}
          </span>
        </div>
      </div>

      {/* Used Tools Bar (Right-aligned in Arabic, Left-aligned in English) */}
      <div
        className={`flex flex-wrap items-center gap-1.5 px-3 py-2 border-t ${
          isDark
            ? 'border-white/[0.06] bg-black/35'
            : 'border-[#161619]/[0.06] bg-[#FAF4E6]/65'
        }`}
      >
        {shot.tools.map((tool) => (
          <span
            key={tool}
            dir="ltr"
            className={`px-2 py-0.5 font-mono text-[10px] font-medium ${
              isDark
                ? 'bg-white/[0.07] text-[#e5e5e0]'
                : 'bg-[#161619]/[0.07] text-[#2a2722]'
            }`}
          >
            {tool}
          </span>
        ))}
      </div>
    </button>
  );
};

export const ShowcaseBridgeSection: React.FC<ShowcaseBridgeSectionProps> = ({
  sectionId = 'showcase-bridge',
  theme = 'dark',
  language = 'ar',
  onSelectPlanAndScroll,
}) => {
  const isDark = theme === 'dark';
  const isAr = language === 'ar';

  return (
    <section
      id={sectionId}
      dir={isAr ? 'rtl' : 'ltr'}
      aria-label={isAr ? 'لقطات حية من الأعمال والتوجيه للتواصل' : 'Live portfolio snapshots before talk'}
      className={`relative w-full py-12 sm:py-20 overflow-hidden transition-colors duration-200 ${
        isDark ? 'bg-black text-[#f1f1ef]' : 'bg-[#FAF4E6] text-[#161619]'
      }`}
    >
      {/* Top Centered Header Directing Visitor Eye */}
      <div className="max-w-5xl mx-auto px-5 sm:px-10 md:px-[72px] lg:px-20 xl:px-24 text-center mb-8 sm:mb-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionEyebrow
            label={
              isAr
                ? '06 / 20 شاشة حقيقية ومختلفة من مستودعات المشاريع'
                : '06 / 20 UNIQUE REAL SCREENS FROM LIVE REPOSITORIES'
            }
            isDark={isDark}
            isAr={isAr}
          />

          <h3
            className={`${
              isAr ? 'font-cairo font-black' : 'font-sans font-black'
            } text-2xl sm:text-3xl lg:text-[42px] leading-[1.18] tracking-tight mb-3`}
          >
            {isAr ? (
              <>
                كل شاشة هنا حقيقية ومحدّثة — والدور الآن على{' '}
                <span className="relative inline-block pb-1">
                  <span className="relative z-10 text-[#f05246]">مشروعك القادم</span>
                  <BrushUnderline />
                </span>
              </>
            ) : (
              <>
                Every screen here is live &amp; updated — next up is{' '}
                <span className="relative inline-block pb-1">
                  <span className="relative z-10 text-[#f05246]">your project</span>
                  <BrushUnderline />
                </span>
              </>
            )}
          </h3>

          <p
            className={`${
              isAr ? 'font-cairo' : 'font-sans'
            } text-[14px] sm:text-[16px] max-w-2xl mx-auto ${
              isDark ? 'text-[#b8b8b2]' : 'text-[#4e4a42]'
            }`}
          >
            {isAr
              ? 'اضغط على أي شاشة قريبة من فكرتك لاختيار الباقة المناسبة تلقائياً والانتقال مباشرة إلى «لنتحدث معاً».'
              : 'Click any live interface similar to your idea to select its matching package automatically and jump straight to Let’s Talk.'}
          </p>
        </motion.div>
      </div>

      {/* Dual Animated Non-Repeating Real-Image Strips */}
      <div className="relative w-full space-y-5 sm:space-y-6 py-1">
        {/* Seamless Side Edge Fades */}
        <div
          className={`pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-28 z-20 transition-colors ${
            isDark
              ? 'bg-gradient-to-r from-black via-black/80 to-transparent'
              : 'bg-gradient-to-r from-[#FAF4E6] via-[#FAF4E6]/80 to-transparent'
          }`}
        />
        <div
          className={`pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-28 z-20 transition-colors ${
            isDark
              ? 'bg-gradient-to-l from-black via-black/80 to-transparent'
              : 'bg-gradient-to-l from-[#FAF4E6] via-[#FAF4E6]/80 to-transparent'
          }`}
        />

        {/* Row 1: 10 Distinct Screenshots Gliding Continuously Left */}
        <div className="overflow-hidden">
          <div dir="ltr" className="flex">
            <div className="animate-gallery-left flex items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5">
              {SHOWCASE_SNAPSHOT_ROW_ONE.concat(SHOWCASE_SNAPSHOT_ROW_ONE).map((shot, idx) => (
                <SnapshotTile
                  key={`bridge-r1-${shot.id}-${idx}`}
                  shot={shot}
                  isDark={isDark}
                  isAr={isAr}
                  onPick={onSelectPlanAndScroll}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Row 2: 10 Different Distinct Screenshots Gliding Continuously Right */}
        <div className="overflow-hidden">
          <div dir="ltr" className="flex">
            <div className="animate-gallery-right flex items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5">
              {SHOWCASE_SNAPSHOT_ROW_TWO.concat(SHOWCASE_SNAPSHOT_ROW_TWO).map((shot, idx) => (
                <SnapshotTile
                  key={`bridge-r2-${shot.id}-${idx}`}
                  shot={shot}
                  isDark={isDark}
                  isAr={isAr}
                  onPick={onSelectPlanAndScroll}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShowcaseBridgeSection;
