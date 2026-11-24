import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Globe } from 'lucide-react';

interface FloatingControlsProps {
  theme: 'light' | 'dark';
  onThemeToggle: (theme: 'light' | 'dark') => void;
  language: 'ar' | 'en';
  onLanguageToggle: (lang: 'ar' | 'en') => void;
  onOpenMenu: () => void;
  onLogoClick: () => void;
  hideMenus?: boolean;
}

export const FloatingControls: React.FC<FloatingControlsProps> = ({
  theme,
  onThemeToggle,
  language,
  onLanguageToggle,
  onOpenMenu,
  onLogoClick,
  hideMenus = false,
}) => {
  const isAr = language === 'ar';
  const isDark = theme === 'dark';

  const [isThemeSpinning, setIsThemeSpinning] = useState(false);
  const [isLangSpinning, setIsLangSpinning] = useState(false);
  const [themeRipple, setThemeRipple] = useState<{
    x: number;
    y: number;
    color: string;
  } | null>(null);

  // ----------------------------------------------------
  // THEME CLICK: Circular Ripple / View Transition from Icon
  // ----------------------------------------------------
  const handleThemeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const nextTheme = isDark ? 'light' : 'dark';
    const targetColor = nextTheme === 'dark' ? '#000000' : '#ffffff';

    // 1. Icon spin & bounce
    setIsThemeSpinning(true);
    setTimeout(() => setIsThemeSpinning(false), 600);

    // 2. Ripple wave burst from icon coordinates
    setThemeRipple({ x, y, color: targetColor });
    setTimeout(() => setThemeRipple(null), 700);

    // 3. Native Circular View Transition if supported
    const doc = document as any;
    if (typeof doc !== 'undefined' && 'startViewTransition' in doc) {
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = doc.startViewTransition(() => {
        onThemeToggle(nextTheme);
      });

      transition.ready.then(() => {
        doc.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 600,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      });
    } else {
      onThemeToggle(nextTheme);
    }
  };

  // ----------------------------------------------------
  // LANGUAGE CLICK: Smooth Spin (No jarring circular clip)
  // ----------------------------------------------------
  const handleLanguageClick = () => {
    const nextLang = isAr ? 'en' : 'ar';

    setIsLangSpinning(true);
    setTimeout(() => setIsLangSpinning(false), 500);

    onLanguageToggle(nextLang);
  };

  return (
    <>
      {/* Expanding Ripple Circle from Icon Coordinates */}
      {themeRipple && (
        <div
          style={{
            position: 'fixed',
            left: themeRipple.x,
            top: themeRipple.y,
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            backgroundColor: themeRipple.color,
            pointerEvents: 'none',
            zIndex: 99998,
            boxShadow: `0 0 40px ${themeRipple.color}`,
          }}
          className="animate-ripple-burst"
        />
      )}

      <div
        dir={isAr ? 'rtl' : 'ltr'}
        className="pointer-events-none select-none"
      >
        {/* ========================================================= */}
        {/* CORNER 1: Pure AG Logo (Mobile only — Desktop is in Sidebar) */}
        {/* ========================================================= */}
        {!hideMenus && (
          <div
            className={`md:hidden fixed top-5 sm:top-6 z-40 pointer-events-auto transition-all duration-200 ${
              isAr ? 'right-4 sm:right-7 lg:right-10' : 'left-4 sm:left-7 lg:left-10'
            }`}
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              onClick={onLogoClick}
              className={`flex items-center justify-center cursor-pointer group transition-colors duration-200 select-none p-1 focus:outline-none ${
                isDark
                  ? 'text-[#f1f1ef] hover:text-[#f05246]'
                  : 'text-[#161619] hover:text-[#f05246]'
              }`}
              aria-label={isAr ? 'العودة للأعلى' : 'Back to top'}
              title={isAr ? 'الرئيسية - للأعلى' : 'AG - Back to top'}
            >
              <div className="flex items-center gap-1 font-dot text-[26px] sm:text-[30px] font-bold leading-none select-none tracking-tight">
                <span>AG</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#f05246] -mt-3 animate-pulse" />
              </div>
            </motion.button>
          </div>
        )}

        {/* ========================================================= */}
        {/* CORNER 2: Icon-Only Floating Controls (Mobile only)         */}
        {/* ========================================================= */}
        <div
          className={`md:hidden fixed top-5 sm:top-6 z-40 pointer-events-auto flex items-center gap-3 sm:gap-3.5 transition-all duration-200 ${
            isAr ? 'left-4 sm:left-7 lg:left-10' : 'right-4 sm:right-7 lg:right-10'
          }`}
        >
          {/* 1. Language Icon Button (Mobile only — Desktop is in Sidebar) */}
          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleLanguageClick}
            className={`md:hidden p-1.5 cursor-pointer transition-colors duration-200 group focus:outline-none ${
              isDark
                ? 'text-[#f1f1ef] hover:text-[#f05246]'
                : 'text-[#161619] hover:text-[#f05246]'
            }`}
            aria-label={isAr ? 'التحويل للإنجليزية' : 'Switch to Arabic'}
            title={isAr ? 'الإنجليزية' : 'Arabic'}
          >
            <Globe
              className={`size-[20px] sm:size-[22px] transition-transform duration-500 ease-out ${
                isLangSpinning ? 'rotate-[360deg] scale-110' : 'rotate-0 scale-100'
              }`}
            />
          </motion.button>

          {/* 2. Theme Icon Button (Mobile only — Desktop is in Sidebar) */}
          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleThemeClick}
            className={`md:hidden p-1.5 cursor-pointer transition-colors duration-200 group focus:outline-none ${
              isDark
                ? 'text-[#f1f1ef] hover:text-[#f05246]'
                : 'text-[#161619] hover:text-[#f05246]'
            }`}
            aria-label={
              isAr
                ? isDark
                  ? 'تفعيل الوضع الفاتح'
                  : 'تفعيل الوضع الليلي'
                : isDark
                ? 'Switch to Light Mode'
                : 'Switch to Dark Mode'
            }
            title={
              isAr
                ? isDark
                  ? 'الوضع الفاتح'
                  : 'الوضع الليلي'
                : isDark
                ? 'Light Mode'
                : 'Dark Mode'
            }
          >
            {isDark ? (
              <Moon
                className={`size-[20px] sm:size-[22px] transition-transform duration-500 ease-out ${
                  isThemeSpinning ? 'rotate-[360deg] scale-110' : 'rotate-0 scale-100'
                }`}
              />
            ) : (
              <Sun
                className={`size-[20px] sm:size-[22px] transition-transform duration-500 ease-out ${
                  isThemeSpinning ? 'rotate-[360deg] scale-110' : 'rotate-0 scale-100'
                }`}
              />
            )}
          </motion.button>

          {/* 3. Menu Icon Button (Hidden during intro) */}
          {!hideMenus && (
            <motion.button
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={onOpenMenu}
              className={`p-1.5 sm:p-2 cursor-pointer transition-colors duration-200 group focus:outline-none ${
                isDark
                  ? 'text-[#f1f1ef] hover:text-[#f05246]'
                  : 'text-[#161619] hover:text-[#f05246]'
              }`}
              aria-label={isAr ? 'فتح القائمة' : 'Open menu'}
              title={isAr ? 'القائمة' : 'Menu'}
            >
              <svg
                viewBox="0 0 16 16"
                className="size-[20px] sm:size-[22px] transition-transform duration-300 group-hover:scale-110"
                fill="currentColor"
              >
                <path d="M0 0H6V6H0V0ZM10 0H16V6H10V0ZM0 10H6V16H0V10ZM10 10H16V16H10V10Z" />
              </svg>
            </motion.button>
          )}
        </div>
      </div>
    </>
  );
};
