import React from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Sparkles,
  ArrowUpRight,
  ArrowUpLeft,
} from 'lucide-react';
import { CAREER_MILESTONES } from './portfolioData';

interface CareerJourneySectionProps {
  sectionId?: string;
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
  onNavigateToAbout?: () => void;
  onNavigateToProjects?: () => void;
}

export const CareerJourneySection: React.FC<CareerJourneySectionProps> = ({
  sectionId = 'career-journey',
  theme = 'dark',
  language = 'ar',
  onNavigateToAbout,
}) => {
  const isDark = theme === 'dark';
  const isAr = language === 'ar';

  return (
    <section
      id={sectionId}
      dir={isAr ? 'rtl' : 'ltr'}
      className={`relative w-full px-6 sm:px-10 lg:px-14 py-16 sm:py-20 lg:py-24 transition-colors duration-200 ${
        isDark ? 'bg-black text-[#f1f1ef]' : 'bg-white text-[#111111]'
      }`}
      data-node-id="vertical-career-timeline"
    >
      {/* ------------------------------------------------------------------ */}
      {/* 1. SECTION HEADER                                                  */}
      {/* ------------------------------------------------------------------ */}
      <div className="max-w-4xl mx-auto mb-16 sm:mb-20 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#f05246]/25 bg-[#f05246]/10 mb-4">
          <span className="w-2 h-2 rounded-full bg-[#f05246] animate-pulse" />
          <span className="font-mono text-[12px] sm:text-[13px] uppercase tracking-wider text-[#f05246] font-semibold">
            {isAr ? '04 / المسار والخبرات العملية' : '04 / CAREER & PROFESSIONAL PATH'}
          </span>
        </div>
        <div className="relative inline-block mb-4">
          <h2
            className={`${
              isAr ? 'font-cairo font-bold' : 'font-sans'
            } text-2xl sm:text-3xl lg:text-4xl leading-tight ${
              isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
            }`}
          >
            {isAr ? 'محطات المسيرة المهنية والشركات' : 'Professional Path & Companies'}
          </h2>
          <div className="h-[2px] w-1/2 mx-auto bg-gradient-to-r from-transparent via-[#f05246] to-transparent rounded-full mt-2" />
        </div>
        <p
          className={`${
            isAr ? 'font-cairo' : 'font-sans'
          } text-[15px] sm:text-[16px] leading-relaxed max-w-2xl mx-auto ${
            isDark ? 'text-[#adada8]' : 'text-[#595963]'
          }`}
        >
          {isAr
            ? 'رحلة تطور مستمرة عبر محطات وتجارب حقيقية في شركات رائدة وبيئات عمل متعددة.'
            : 'A continuous evolution through real-world software engineering roles in leading companies.'}
        </p>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* 2. VERTICAL TIMELINE WITH SPACIOUS MILESTONES & DIRECTIONAL MOTION */}
      {/* ------------------------------------------------------------------ */}
      <div className="relative max-w-5xl mx-auto">
        {/* Central Vertical Glowing Track */}
        <div
          className={`absolute top-4 bottom-8 w-[2px] transition-all ${
            isAr
              ? 'right-4 sm:right-6 md:right-1/2 md:translate-x-1/2'
              : 'left-4 sm:left-6 md:left-1/2 md:-translate-x-1/2'
          } bg-gradient-to-b from-[#f05246] via-[#f05246]/40 to-transparent`}
        />

        {/* Milestone Nodes with Left/Right Entrance Transitions */}
        <div className="space-y-16 sm:space-y-20">
          {CAREER_MILESTONES.map((milestone, idx) => {
            const isEven = idx % 2 === 0;
            // Directional slide: even cards from one side, odd cards from the other side
            const slideOffset = isEven
              ? (isAr ? 60 : -60)
              : (isAr ? -60 : 60);

            return (
              <div
                key={milestone.id}
                className="relative flex flex-col md:flex-row items-center w-full"
              >
                {/* Central Interactive Node Point */}
                <div
                  className={`absolute z-20 flex items-center justify-center transition-all ${
                    isAr
                      ? 'right-4 sm:right-6 md:right-1/2 md:translate-x-1/2 -translate-y-1/2 top-8 md:top-1/2'
                      : 'left-4 sm:left-6 md:left-1/2 md:-translate-x-1/2 -translate-y-1/2 top-8 md:top-1/2'
                  }`}
                >
                  <div
                    className={`relative size-11 sm:size-13 rounded-full border-2 flex items-center justify-center select-none shadow-xl ${
                      isDark
                        ? 'bg-[#121217] border-[#f05246] text-white shadow-[0_0_24px_rgba(240,82,70,0.4)]'
                        : 'bg-white border-[#f05246] text-[#161619] shadow-[0_4px_16px_rgba(240,82,70,0.25)]'
                    }`}
                  >
                    {milestone.isCurrent && (
                      <span className="absolute -inset-1 rounded-full border border-[#f05246] animate-ping opacity-40 pointer-events-none" />
                    )}
                    <span className="font-mono text-[13px] sm:text-[14px] font-bold text-[#f05246]">
                      {isAr ? '٠' + milestone.num : milestone.num}
                    </span>
                  </div>

                  {/* Horizontal connecting subtle beam joining node to card */}
                  <div
                    className={`hidden md:block absolute top-1/2 w-16 lg:w-20 h-[1.5px] pointer-events-none ${
                      isAr
                        ? isEven
                          ? 'left-full bg-gradient-to-r from-[#f05246]/60 to-transparent'
                          : 'right-full bg-gradient-to-l from-[#f05246]/60 to-transparent'
                        : isEven
                        ? 'right-full bg-gradient-to-l from-[#f05246]/60 to-transparent'
                        : 'left-full bg-gradient-to-r from-[#f05246]/60 to-transparent'
                    }`}
                  />
                </div>

                {/* Animated Milestone Card: Positioned with generous breathing room ("مش لازق في الخط") */}
                <motion.div
                  initial={{ opacity: 0, x: slideOffset }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className={`w-full md:w-1/2 ${
                    isAr
                      ? isEven
                        ? 'md:pl-20 lg:pl-28 md:text-right text-right'
                        : 'md:pr-20 lg:pr-28 md:text-left text-right md:order-last'
                      : isEven
                      ? 'md:pr-20 lg:pr-28 md:text-left text-left'
                      : 'md:pl-20 lg:pl-28 md:text-right text-left md:order-last'
                  } ${isAr ? 'pr-16 sm:pr-20 md:pr-0' : 'pl-16 sm:pl-20 md:pl-0'}`}
                >
                  <motion.div
                    whileHover={{ y: -6, scale: 1.015 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    onClick={onNavigateToAbout}
                    className={`group relative p-6 sm:p-7 rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden ${
                      isDark
                        ? 'bg-[#0d0d12]/95 backdrop-blur-sm border-white/10 hover:border-[#f05246]/60 hover:shadow-[0_16px_40px_rgba(240,82,70,0.2)]'
                        : 'bg-white border-neutral-200 hover:border-[#f05246] hover:shadow-lg'
                    }`}
                  >
                    {/* Top Accent Gradient Line on Hover */}
                    <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#f05246]/0 group-hover:via-[#f05246] to-transparent transition-all duration-500" />

                    {/* Top Row: Year Badge & Status */}
                    <div className="flex items-center justify-between gap-3 mb-3.5">
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-[12px] font-mono border ${
                        isDark ? 'border-white/15 bg-white/[0.04]' : 'border-neutral-200 bg-neutral-100 text-neutral-700'
                      }`}>
                        <Calendar size={13} className="text-[#f05246]" />
                        <span>{isAr ? milestone.year : milestone.yearEn}</span>
                      </div>
                      <span
                        className="text-[11px] font-medium px-2.5 py-0.5 rounded-full"
                        style={{
                          backgroundColor: `${milestone.accentColor}22`,
                          color: milestone.accentColor,
                        }}
                      >
                        {isAr ? milestone.badgeAr : milestone.badgeEn}
                      </span>
                    </div>

                    {/* Company & Role */}
                    <h3
                      className={`${
                        isAr ? 'font-cairo font-bold' : 'font-sans font-semibold'
                      } text-lg sm:text-xl text-[#f05246] mb-1 group-hover:text-[#ff6b5f] transition-colors`}
                    >
                      {isAr ? milestone.companyAr : milestone.companyEn}
                    </h3>
                    <p
                      className={`${
                        isAr ? 'font-cairo' : 'font-sans'
                      } text-[14px] sm:text-[15px] mb-3 opacity-90 leading-snug ${
                        isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                      }`}
                    >
                      {isAr ? milestone.roleAr : milestone.roleEn}
                    </p>

                    {/* Brief Story / Tasks */}
                    <p
                      className={`${
                        isAr ? 'font-cairo' : 'font-sans'
                      } text-[13px] leading-relaxed mb-4 opacity-75 ${
                        isDark ? 'text-[#adada8]' : 'text-[#595963]'
                      }`}
                    >
                      {isAr ? milestone.storyAr : milestone.storyEn}
                    </p>

                    {/* Highlight Box */}
                    <div className="mb-4 p-3 rounded-xl border border-[#f05246]/25 bg-[#f05246]/5 flex items-start gap-2.5">
                      <Sparkles size={16} className="text-[#f05246] shrink-0 mt-0.5" />
                      <p
                        className={`${
                          isAr ? 'font-cairo font-semibold' : 'font-sans font-medium'
                        } text-xs sm:text-[13px] ${isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'}`}
                      >
                        {isAr ? milestone.highlightAr : milestone.highlightEn}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {(isAr && milestone.tagsAr ? milestone.tagsAr : milestone.tags).map((tag) => (
                        <span
                          key={tag}
                          className={`text-[11px] px-2.5 py-0.5 rounded ${
                            isAr ? 'font-cairo font-medium' : 'font-mono'
                          } ${
                            isDark
                              ? 'bg-white/5 text-white/80 border border-white/5'
                              : 'bg-black/5 text-[#161619] border border-black/5'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Navigation Link to Dedicated Experience Page */}
                    <div className="flex items-center justify-between pt-3 border-t border-white/5 text-[12px] sm:text-[13px] text-[#f05246] font-semibold">
                      <span>{isAr ? 'استعراض صفحة الخبرات والشركات' : 'View full companies & experience page'}</span>
                      <span className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5">
                        {isAr ? <ArrowUpLeft size={16} /> : <ArrowUpRight size={16} />}
                      </span>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Empty Half on Desktop to preserve alternating structure */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CareerJourneySection;
