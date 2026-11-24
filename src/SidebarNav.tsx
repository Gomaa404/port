import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Globe } from 'lucide-react';

export interface NavSectionItem {
  id: string;
  num: string;
  labelEn: string;
  labelAr: string;
}

interface SidebarNavProps {
  sections: NavSectionItem[];
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  language?: 'ar' | 'en';
  onLanguageToggle?: (lang: 'ar' | 'en') => void;
  theme?: 'light' | 'dark';
  onThemeToggle?: (theme: 'light' | 'dark') => void;
  onLogoClick?: () => void;
  onOpenMenu?: () => void;
  hideMenus?: boolean;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  sections,
  activeSection,
  onNavigate,
  language = 'ar',
  onLanguageToggle,
  theme = 'light',
  onThemeToggle,
  onLogoClick,
  onOpenMenu,
  hideMenus = false,
}) => {
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const [hoveredId, setHoveredId] = useState<string | null>(null);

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
    if (!onThemeToggle) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const nextTheme = isDark ? 'light' : 'dark';
    const targetColor = nextTheme === 'dark' ? '#000000' : '#ffffff';

    setIsThemeSpinning(true);
    setTimeout(() => setIsThemeSpinning(false), 600);

    setThemeRipple({ x, y, color: targetColor });
    setTimeout(() => setThemeRipple(null), 700);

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
  // LANGUAGE CLICK: Smooth Spin
  // ----------------------------------------------------
  const handleLanguageClick = () => {
    if (!onLanguageToggle) return;
    const nextLang = isAr ? 'en' : 'ar';
    setIsLangSpinning(true);
    setTimeout(() => setIsLangSpinning(false), 500);
    onLanguageToggle(nextLang);
  };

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

      <aside
        dir="ltr"
        aria-label="Sidebar navigation"
        className={`hidden md:flex fixed z-40 top-0 bottom-0 ${
          isAr
            ? 'right-2 sm:right-3 lg:right-4'
            : 'left-2 sm:left-3 lg:left-4'
        } w-auto flex-col ${hideMenus ? 'justify-end' : 'justify-between'} items-center py-6 sm:py-8 pointer-events-none select-none bg-transparent`}
      >
        {/* ========================================================= */}
        {/* TOP: AG Logo (Transparent, tucked back, crisp typography)  */}
        {/* ========================================================= */}
        {!hideMenus && (
          <div className={`flex flex-col ${isAr ? 'items-end' : 'items-start'} w-full pointer-events-auto`}>
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={onLogoClick}
              className={`cursor-pointer transition-colors duration-200 select-none p-1 focus:outline-none flex items-center justify-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] ${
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
        {/* MIDDLE: Scroll Section Indicators (Dashes)                */}
        {/* ========================================================= */}
        {!hideMenus && sections.length > 0 && (
          <div
            className={`flex flex-col ${
              isAr ? 'items-end' : 'items-start'
            } gap-3.5 my-auto w-auto pointer-events-auto`}
          >
            {sections.map((sec) => {
              const isActive = activeSection === sec.id;
              const isHovered = hoveredId === sec.id;
              const label = isAr ? sec.labelAr : sec.labelEn;

              return (
                <button
                  key={sec.id}
                  id={`nav-dot-${sec.id}`}
                  onClick={() => onNavigate(sec.id)}
                  onMouseEnter={() => setHoveredId(sec.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`group relative flex items-center ${
                    isAr ? 'justify-end' : 'justify-start'
                  } w-full py-1.5 cursor-pointer focus:outline-none`}
                  aria-label={`${sec.num} - ${label}`}
                >
                  {/* Tooltip on Hover (Always inwards) */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, x: isAr ? 8 : -8, scale: 0.94 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: isAr ? 8 : -8, scale: 0.94 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                        dir={isAr ? 'rtl' : 'ltr'}
                        className={`absolute ${
                          isAr ? 'right-full mr-3.5' : 'left-full ml-3.5'
                        } whitespace-nowrap flex items-center gap-1.5 pointer-events-none px-3 py-1 rounded-full text-[11px] backdrop-blur-md shadow-lg border z-30 ${
                          isDark
                            ? 'bg-black/90 text-white border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.8)]'
                            : 'bg-[#18181b]/95 text-white border-black/10 shadow-[0_4px_20px_rgba(0,0,0,0.2)]'
                        }`}
                      >
                        <span className="font-mono text-[#f05246] font-bold text-[10px]">
                          {isAr
                            ? sec.num === '01'
                              ? '٠١'
                              : sec.num === '02'
                              ? '٠٢'
                              : sec.num === '03'
                              ? '٠٣'
                              : sec.num === '04'
                              ? '٠٤'
                              : sec.num === '05'
                              ? '٠٥'
                              : sec.num === '06'
                              ? '٠٦'
                              : '٠٧'
                            : sec.num}
                        </span>
                        <span
                          className={`${
                            isAr ? 'font-cairo font-medium' : 'font-mono'
                          } tracking-wide text-[11px] text-[#f1f1ef]`}
                        >
                          {label}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Dash Line: Inactive stays back on the far right/edge, Active steps forward extending outward */}
                  <motion.span
                    layout
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className={`block rounded-full transition-all duration-300 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] ${
                      isActive
                        ? `h-[3px] bg-[#f05246] shadow-[0_0_14px_rgba(240,82,70,0.95)] opacity-100 z-10 ${
                            isAr
                              ? 'w-[28px] sm:w-[34px] -translate-x-1.5'
                              : 'w-[28px] sm:w-[34px] translate-x-1.5'
                          }`
                        : isHovered
                        ? isDark
                          ? `h-[2px] bg-white opacity-95 shadow-[0_0_8px_rgba(255,255,255,0.45)] ${
                              isAr
                                ? 'w-[18px] sm:w-[22px] -translate-x-0.5'
                                : 'w-[18px] sm:w-[22px] translate-x-0.5'
                            }`
                          : `h-[2px] bg-[#161619] opacity-95 ${
                              isAr
                                ? 'w-[18px] sm:w-[22px] -translate-x-0.5'
                                : 'w-[18px] sm:w-[22px] translate-x-0.5'
                            }`
                        : isDark
                        ? 'w-[8px] sm:w-[10px] h-[1.5px] bg-white/35 group-hover:bg-white/80 translate-x-0'
                        : 'w-[8px] sm:w-[10px] h-[1.5px] bg-black/35 group-hover:bg-black/80 translate-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}

        {/* ========================================================= */}
        {/* BOTTOM: Language & Theme Icons (Transparent, glyph only)   */}
        {/* ========================================================= */}
        <div className={`flex flex-col ${isAr ? 'items-end' : 'items-start'} gap-3 w-full pointer-events-auto`}>
          {/* Language Toggle Icon Button */}
          <motion.button
            whileHover={{ scale: 1.18 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleLanguageClick}
            className={`p-1.5 cursor-pointer transition-colors duration-200 focus:outline-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] ${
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

          {/* Theme Toggle Icon Button */}
          <motion.button
            whileHover={{ scale: 1.18 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleThemeClick}
            className={`p-1.5 cursor-pointer transition-colors duration-200 focus:outline-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] ${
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

          {/* Menu Toggle Icon Button — Hidden during intro */}
          {!hideMenus && onOpenMenu && (
            <motion.button
              whileHover={{ scale: 1.18 }}
              whileTap={{ scale: 0.9 }}
              onClick={onOpenMenu}
              className={`p-1.5 cursor-pointer transition-colors duration-200 focus:outline-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] ${
                isDark
                  ? 'text-[#f1f1ef] hover:text-[#f05246]'
                  : 'text-[#161619] hover:text-[#f05246]'
              }`}
              aria-label={isAr ? 'فتح القائمة' : 'Open menu'}
              title={isAr ? 'القائمة' : 'Menu'}
            >
              <svg
                viewBox="0 0 16 16"
                className="size-[19px] sm:size-[21px] transition-transform duration-300 group-hover:scale-110"
                fill="currentColor"
              >
                <path d="M0 0H6V6H0V0ZM10 0H16V6H10V0ZM0 10H6V16H0V10ZM10 10H16V16H10V10Z" />
              </svg>
            </motion.button>
          )}
        </div>
      </aside>
    </>
  );
};

export default SidebarNav;
