import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete?: () => void;
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
  fullscreen?: boolean;
  durationMs?: number;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  onComplete,
  theme = 'dark',
  language = 'ar',
  fullscreen = true,
  durationMs = 1800,
}) => {
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const [progress, setProgress] = useState(0);
  const [statusIdx, setStatusIdx] = useState(0);

  const STATUSES = isAr
    ? [
        'جاري تهيئة نظام الواجهة...',
        'تحميل الأصول والرسومات التفاعلية...',
        'تجميع متغيرات التصميم والخطوط...',
        'النظام جاهز للتشغيل.',
      ]
    : [
        'INITIALIZING INTERFACE ENGINE...',
        'LOADING ASSETS & INTERACTIVE ASSETS...',
        'COMPILING DESIGN TOKENS & FONTS...',
        'SYSTEM READY.',
      ];

  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const currentProgress = Math.min(100, Math.floor((elapsed / durationMs) * 100));
      setProgress(currentProgress);

      const nextStatusIdx = Math.min(
        STATUSES.length - 1,
        Math.floor((currentProgress / 100) * STATUSES.length)
      );
      setStatusIdx(nextStatusIdx);

      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          if (onComplete) onComplete();
        }, 300);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [durationMs, onComplete, STATUSES.length]);

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className={`${
        fullscreen ? 'fixed inset-0 z-50' : 'relative w-full h-[400px]'
      } flex flex-col items-center justify-center select-none overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-black text-[#f1f1ef]' : 'bg-[#FAF4E6] text-[#111111]'
      }`}
    >
      {/* Background Ambient Radial Glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] rounded-full bg-[#f05246]/10 blur-[100px] animate-pulse" />
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-sm w-full px-6 text-center">
        {/* Animated Pixel AG Brand Logo */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="relative mb-6"
        >
          {/* Pulsing Ring Behind Logo */}
          <div className="absolute inset-0 rounded-full border border-[#f05246]/30 animate-ping opacity-35" />

          {/* Logo Text */}
          <span
            className="font-dot text-[64px] sm:text-[76px] leading-none text-[#f05246] block drop-shadow-[0_0_24px_rgba(240,82,70,0.5)]"
          >
            AG
          </span>
        </motion.div>

        {/* Live Numeric Percentage Counter */}
        <div className="flex items-baseline justify-center gap-1 font-mono mb-3">
          <span className="text-[34px] sm:text-[40px] font-bold text-current leading-none tracking-tight">
            {progress}
          </span>
          <span className="text-[18px] text-[#f05246] font-bold">%</span>
        </div>

        {/* High-Precision Cyber Progress Track */}
        <div
          dir="ltr"
          className={`w-full h-[4px] rounded-full overflow-hidden mb-5 ${
            isDark ? 'bg-white/10' : 'bg-black/10'
          }`}
        >
          <motion.div
            style={{
              width: `${progress}%`,
              boxShadow: '0 0 14px #f05246, 0 0 4px #f05246',
            }}
            className="h-full bg-[#f05246] rounded-full transition-all duration-75 ease-linear"
          />
        </div>

        {/* Status Line with Typing/Fade Effect */}
        <div className="h-6 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={statusIdx}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className={`${
                isAr ? 'font-cairo' : 'font-mono'
              } text-[11px] sm:text-[12px] uppercase tracking-wider text-[#a1a19c] font-medium whitespace-nowrap`}
            >
              {STATUSES[statusIdx]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Tech Decorator Details */}
        <div className="flex items-center gap-4 mt-6 pt-4 border-t border-current/10 font-mono text-[10px] text-[#888884]">
          <span>VER: 2.4.0</span>
          <span>•</span>
          <span>BUFFER: OK</span>
          <span>•</span>
          <span className="text-[#f05246]">ACTIVE</span>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
