import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Globe } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { PERSONAL_INFO } from './portfolioData';

interface FloatingControlsProps {
  theme: 'light' | 'dark';
  onThemeToggle: (theme: 'light' | 'dark') => void;
  language: 'ar' | 'en';
  onLanguageToggle: (lang: 'ar' | 'en') => void;
  onLogoClick: () => void;
  hideMenus?: boolean;
}

export const FloatingControls: React.FC<FloatingControlsProps> = ({
  theme,
  onThemeToggle,
  language,
  onLanguageToggle,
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

  const handleThemeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const nextTheme = isDark ? 'light' : 'dark';
    const targetColor = nextTheme === 'dark' ? '#000000' : '#FAF4E6';

    setIsThemeSpinning(true);
    setTimeout(() => setIsThemeSpinning(false), 600);

    setThemeRipple({ x, y, color: targetColor });
    setTimeout(() => setThemeRipple(null), 700);

    const doc = document as any;
    if (typeof doc !== 'undefined' && typeof doc.startViewTransition === 'function') {
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      try {
        const transition = doc.startViewTransition(() => {
          onThemeToggle(nextTheme);
        });

        transition.ready
          .then(() => {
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
          })
          .catch(() => {});
      } catch {
        onThemeToggle(nextTheme);
      }
    } else {
      onThemeToggle(nextTheme);
    }
  };

  const handleLanguageClick = () => {
    const nextLang = isAr ? 'en' : 'ar';
    setIsLangSpinning(true);
    setTimeout(() => setIsLangSpinning(false), 500);
    onLanguageToggle(nextLang);
  };

  if (hideMenus) return null;

  return (
    <>
      {/* Expanding Ripple Circle from Theme Icon Coordinates */}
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

      {/* Non-sticky Editorial Top Bar: Logo ALWAYS Top-Left, Theme/Lang ALWAYS Top-Right */}
      <header
        dir="ltr"
        aria-label={isAr ? 'شريط التصفح العلوي' : 'Top navigation bar'}
        className="absolute top-0 inset-x-0 z-40 h-16 sm:h-20 px-5 sm:px-10 md:px-[72px] lg:px-20 xl:px-24 flex items-center justify-between bg-transparent select-none pointer-events-none"
      >
        {/* TOP-LEFT: Site Logo */}
        <div className="pointer-events-auto flex items-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={onLogoClick}
            className={`flex items-center justify-center cursor-pointer group transition-colors duration-200 select-none py-1 focus:outline-none ${
              isDark
                ? 'text-[#f1f1ef] hover:text-[#f05246]'
                : 'text-[#161619] hover:text-[#f05246]'
            }`}
            aria-label={isAr ? 'العودة للرئيسية' : 'Back to home'}
            title={isAr ? 'الرئيسية' : 'AG - Home'}
          >
            <div className="flex items-center gap-1 font-dot text-[26px] sm:text-[30px] font-bold leading-none select-none tracking-tight">
              <span>AG</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#f05246] -mt-3 animate-pulse" />
            </div>
          </motion.button>
        </div>

        {/* TOP-RIGHT: Language + Dark/Light Mode + Mobile WhatsApp */}
        <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2.5">
          {/* Language Icon Button */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleLanguageClick}
            className={`size-9 sm:size-10 flex items-center justify-center cursor-pointer transition-colors duration-200 group focus:outline-none border border-transparent ${
              isDark
                ? 'text-[#f1f1ef] hover:text-[#f05246] hover:bg-white/[0.06]'
                : 'text-[#161619] hover:text-[#f05246] hover:bg-[#161619]/[0.05]'
            }`}
            aria-label={isAr ? 'التحويل للإنجليزية' : 'Switch to Arabic'}
            title={isAr ? 'English' : 'العربية'}
          >
            <Globe
              className={`size-[20px] sm:size-[21px] transition-transform duration-500 ease-out ${
                isLangSpinning ? 'rotate-[360deg] scale-110' : 'rotate-0 scale-100'
              }`}
            />
          </motion.button>

          {/* Theme Icon Button (Dark / Light Mode) */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleThemeClick}
            className={`size-9 sm:size-10 flex items-center justify-center cursor-pointer transition-colors duration-200 group focus:outline-none border border-transparent ${
              isDark
                ? 'text-[#f1f1ef] hover:text-[#f05246] hover:bg-white/[0.06]'
                : 'text-[#161619] hover:text-[#f05246] hover:bg-[#161619]/[0.05]'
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
                className={`size-[20px] sm:size-[21px] transition-transform duration-500 ease-out ${
                  isThemeSpinning ? 'rotate-[360deg] scale-110' : 'rotate-0 scale-100'
                }`}
              />
            ) : (
              <Sun
                className={`size-[20px] sm:size-[21px] transition-transform duration-500 ease-out ${
                  isThemeSpinning ? 'rotate-[360deg] scale-110' : 'rotate-0 scale-100'
                }`}
              />
            )}
          </motion.button>

          {/* Mobile Quick WhatsApp Link */}
          <motion.a
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.9 }}
            href={PERSONAL_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`md:hidden size-9 flex items-center justify-center cursor-pointer transition-colors duration-200 group focus:outline-none ${
              isDark
                ? 'text-[#f1f1ef] hover:text-[#f05246]'
                : 'text-[#161619] hover:text-[#f05246]'
            }`}
            aria-label={isAr ? 'مراسلة مباشرة عبر واتساب' : 'Chat on WhatsApp'}
            title={isAr ? 'واتساب مباشر' : 'WhatsApp'}
          >
            <FaWhatsapp className="size-[20px] transition-transform duration-200 group-hover:scale-110" />
          </motion.a>
        </div>
      </header>
    </>
  );
};
