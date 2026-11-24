import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Sparkles, MessageSquare, Code, ShieldCheck, Zap } from 'lucide-react';

interface ScrollExpandedImageProps {
  src: string;
  alt?: string;
  name?: string;
  role?: string;
  title?: string;
  bio?: string;
  isAr?: boolean;
  isDark?: boolean;
  onContact?: () => void;
}

export const ScrollExpandedImage: React.FC<ScrollExpandedImageProps> = ({
  src,
  alt = 'Abdallah Gomaa',
  name = 'عبد الله محمد جمعة',
  role = 'مطور واجهات أمامية وتطبيقات ويب',
  title = 'شغف بتحويل الأكواد إلى تجارب مستخدم حقيقية وملموسة.',
  bio = 'أركز على أحدث أدوات ومكتبات الويب مثل React، TypeScript، و Next.js مع الاهتمام بالأداء العالي وتجربة المستخدم السريعة وتطوير أنظمة Enterprise عالية الكفاءة.',
  isAr = true,
  isDark = true,
  onContact,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.9', 'center 0.4'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  // Dynamic transforms based on scroll
  const scale = useTransform(smoothProgress, [0, 1], [0.94, 1]);
  const widthPercentage = useTransform(smoothProgress, [0, 1], ['92%', '100%']);
  const borderRadius = useTransform(smoothProgress, [0, 1], ['28px', '22px']);

  // Portrait watermark opacity (subtle, transparent in background with face clearly seen)
  const photoOpacity = useTransform(smoothProgress, [0, 0.7], [0.24, 0.38]);
  const photoScale = useTransform(smoothProgress, [0, 1], [1.05, 1]);

  const contentY = useTransform(smoothProgress, [0, 1], [25, 0]);
  const contentOpacity = useTransform(smoothProgress, [0.1, 0.65], [0.5, 1]);

  return (
    <div
      ref={containerRef}
      dir={isAr ? 'rtl' : 'ltr'}
      className="relative w-full py-8 sm:py-12 lg:py-16 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Scroll-Expanding Card Wrapper */}
      <motion.div
        style={{
          width: widthPercentage,
          scale,
          borderRadius,
        }}
        className={`relative overflow-hidden border shadow-2xl transition-all duration-300 min-h-[540px] sm:min-h-[580px] lg:min-h-[600px] flex flex-col justify-between p-6 sm:p-10 lg:p-12 ${
          isDark
            ? 'bg-[#09090d] border-[#f05246]/30 shadow-[0_20px_60px_rgba(0,0,0,0.85)]'
            : 'bg-[#f6f5f0] border-[#f05246]/25 shadow-[0_20px_50px_rgba(0,0,0,0.08)]'
        }`}
      >
        {/* ================================================================= */}
        {/* BACKGROUND PORTRAIT PHOTO (TRANSPARENT WATERMARK WITH VISIBLE FACE) */}
        {/* Positioned on the left for Arabic RTL, on the right for English LTR */}
        {/* ================================================================= */}
        <div
          className={`absolute inset-y-0 pointer-events-none select-none z-0 overflow-hidden ${
            isAr
              ? 'left-0 sm:left-4 lg:left-8 w-[65%] sm:w-[50%] lg:w-[44%]'
              : 'right-0 sm:right-4 lg:right-8 w-[65%] sm:w-[50%] lg:w-[44%]'
          }`}
        >
          <motion.div
            style={{
              opacity: photoOpacity,
              scale: photoScale,
            }}
            className="relative w-full h-full flex flex-col justify-start"
          >
            {/* The portrait image: object-cover with object-[center_top] guarantees full head & face visibility */}
            {/* Grayscale + feathered vignette dissolves outer background wall into dark card */}
            <img
              src={src}
              alt={alt}
              style={{
                maskImage: 'radial-gradient(ellipse at 50% 28%, black 45%, transparent 78%)',
                WebkitMaskImage: 'radial-gradient(ellipse at 50% 28%, black 45%, transparent 78%)',
              }}
              className="w-full h-full object-cover object-[center_top] filter grayscale contrast-125 brightness-90"
            />

            {/* Bottom Gradient Fade: seamlessly dissolves bottom into card background */}
            <div
              className={`absolute inset-x-0 bottom-0 h-44 ${
                isDark
                  ? 'bg-gradient-to-t from-[#09090d] via-[#09090d]/80 to-transparent'
                  : 'bg-gradient-to-t from-[#f6f5f0] via-[#f6f5f0]/80 to-transparent'
              }`}
            />

            {/* Inner Side Fade: blends smoothly into the card body text */}
            <div
              className={`absolute inset-y-0 w-36 sm:w-48 ${
                isAr
                  ? 'right-0 bg-gradient-to-l from-[#09090d] via-[#09090d]/60 to-transparent'
                  : 'left-0 bg-gradient-to-r from-[#09090d] via-[#09090d]/60 to-transparent'
              }`}
            />

            {/* Top Subtle Fade: prevents hard line at the top */}
            <div
              className={`absolute inset-x-0 top-0 h-20 ${
                isDark
                  ? 'bg-gradient-to-b from-[#09090d]/60 to-transparent'
                  : 'bg-gradient-to-b from-[#f6f5f0]/60 to-transparent'
              }`}
            />
          </motion.div>
        </div>

        {/* Ambient Subtle Accent Glow behind card */}
        {isDark && (
          <>
            <div className="absolute top-0 right-1/4 w-80 h-80 rounded-full bg-[#f05246]/10 blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-[#f05246]/8 blur-[100px] pointer-events-none" />
          </>
        )}

        {/* Top Header Tag */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#f05246] animate-pulse" />
            <p className="font-mono text-[13px] sm:text-[14px] uppercase tracking-wider font-semibold text-[#f05246]">
              {isAr ? '02 / الهوية وخلف الكواليس' : '02 / IDENTITY & BEHIND THE WORK'}
            </p>
          </div>

          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[12px] font-mono ${
              isDark
                ? 'bg-white/5 border-white/10 text-white/90'
                : 'bg-black/5 border-black/10 text-black/90'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>{isAr ? 'متاح للفرص والمشاريع الكبرى' : 'Open for High-Impact Roles'}</span>
          </div>
        </div>

        {/* Center / Body Content: Positioned in foreground with high contrast over transparent photo */}
        <motion.div
          style={{
            y: contentY,
            opacity: contentOpacity,
          }}
          className={`relative z-10 max-w-2xl sm:max-w-3xl my-auto ${
            isAr ? 'mr-0 text-right' : 'ml-0 text-left'
          }`}
        >
          {/* Identity Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#f05246]/10 border border-[#f05246]/30 text-[#f05246] text-xs font-mono font-bold mb-4">
            <Code size={13} />
            <span>{name} • {role}</span>
          </div>

          {/* Impact Statement Heading */}
          <h3
            className={`${
              isAr ? 'font-cairo font-bold' : 'font-sans font-bold'
            } text-2xl sm:text-3xl lg:text-[36px] leading-[1.3] mb-5 ${
              isDark ? 'text-white' : 'text-[#161619]'
            }`}
          >
            {title}
          </h3>

          {/* Bio Description */}
          <p
            className={`${
              isAr ? 'font-cairo' : 'font-sans'
            } text-[15px] sm:text-[17px] leading-[1.75] mb-8 max-w-2xl opacity-90 ${
              isDark ? 'text-[#d0d0cb]' : 'text-[#3d3d44]'
            }`}
          >
            {bio}
          </p>

          {/* Feature Highlights Pills */}
          <div className="flex flex-wrap gap-2.5 sm:gap-3 mb-8">
            <div
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm font-medium ${
                isDark
                  ? 'bg-black/60 backdrop-blur-sm border-white/10 text-white/90'
                  : 'bg-white/80 backdrop-blur-sm border-black/10 text-black/90'
              }`}
            >
              <Zap size={14} className="text-[#f05246]" />
              <span>{isAr ? 'أداء سلس 60fps' : '60fps Fluid Motion'}</span>
            </div>
            <div
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm font-medium ${
                isDark
                  ? 'bg-black/60 backdrop-blur-sm border-white/10 text-white/90'
                  : 'bg-white/80 backdrop-blur-sm border-black/10 text-black/90'
              }`}
            >
              <ShieldCheck size={14} className="text-[#f05246]" />
              <span>{isAr ? 'كود قياسي نظيف (Clean Code)' : 'Clean Architecture'}</span>
            </div>
            <div
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-xs sm:text-sm font-medium ${
                isDark
                  ? 'bg-black/60 backdrop-blur-sm border-white/10 text-white/90'
                  : 'bg-white/80 backdrop-blur-sm border-black/10 text-black/90'
              }`}
            >
              <Sparkles size={14} className="text-[#f05246]" />
              <span>{isAr ? 'دعم كامل RTL & LTR' : 'Bilingual RTL & LTR'}</span>
            </div>
          </div>

          {/* Direct Action Button */}
          {onContact && (
            <div>
              <button
                onClick={onContact}
                className="group relative inline-flex items-center gap-2.5 bg-[#f05246] hover:bg-[#e04539] text-[#100a09] font-semibold text-[15px] h-[52px] px-8 rounded-xl transition-all duration-300 hover:shadow-[0_0_25px_rgba(240,82,70,0.4)] cursor-pointer"
              >
                <MessageSquare size={16} />
                <span className={isAr ? 'font-cairo' : 'font-sans'}>
                  {isAr ? 'تواصل معي مباشرة' : 'GET IN TOUCH DIRECTLY'}
                </span>
                <span className="text-[17px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  {isAr ? '↖' : '↗'}
                </span>
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ScrollExpandedImage;
