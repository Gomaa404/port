import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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
  theme?: 'light' | 'dark';
  hideMenus?: boolean;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  sections,
  activeSection,
  onNavigate,
  language = 'ar',
  theme = 'light',
  hideMenus = false,
}) => {
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isRailHovered, setIsRailHovered] = useState(false);

  if (hideMenus || sections.length === 0) return null;

  const activeIndex = Math.max(
    0,
    sections.findIndex((s) => s.id === activeSection)
  );

  return (
    <aside
      dir="ltr"
      aria-label="Sidebar navigation"
      className="hidden md:flex fixed z-40 top-1/2 -translate-y-1/2 right-2.5 lg:right-3 items-end w-auto flex-col pointer-events-none select-none bg-transparent"
    >
      <nav
        aria-label={isAr ? 'أقسام الصفحة' : 'Page sections'}
        onMouseEnter={() => setIsRailHovered(true)}
        onMouseLeave={() => {
          setIsRailHovered(false);
          setHoveredId(null);
        }}
        className="flex flex-col items-end pl-3 pr-0.5 -ml-3 py-2 pointer-events-auto"
      >
        <ul className="flex flex-col items-end w-full gap-0 list-none m-0 p-0">
          {sections.map((sec, idx) => {
            const isActive = activeSection === sec.id;
            const isHovered = hoveredId === sec.id;
            const showTooltip =
              isHovered || (isRailHovered && hoveredId === null && isActive);
            const label = isAr ? sec.labelAr : sec.labelEn;
            const distance = Math.abs(idx - activeIndex);

            let dashClasses = '';
            if (isActive) {
              dashClasses =
                'w-[32px] sm:w-[36px] h-[3.5px] bg-[#f05246] shadow-[0_0_12px_rgba(240,82,70,0.85)] opacity-100';
            } else if (isHovered) {
              dashClasses = isDark
                ? 'w-[28px] sm:w-[32px] h-[3px] bg-[#f05246] opacity-100 shadow-[0_0_8px_rgba(240,82,70,0.65)]'
                : 'w-[28px] sm:w-[32px] h-[3px] bg-[#f05246] opacity-100';
            } else if (distance === 1) {
              dashClasses = isDark
                ? `w-[22px] sm:w-[24px] h-[2px] ${isRailHovered ? 'bg-white/85' : 'bg-white/65'}`
                : `w-[22px] sm:w-[24px] h-[2px] ${isRailHovered ? 'bg-[#161619]/85' : 'bg-[#161619]/65'}`;
            } else if (distance === 2) {
              dashClasses = isDark
                ? `w-[17px] sm:w-[19px] h-[2px] ${isRailHovered ? 'bg-white/75' : 'bg-white/55'}`
                : `w-[17px] sm:w-[19px] h-[2px] ${isRailHovered ? 'bg-[#161619]/70' : 'bg-[#161619]/50'}`;
            } else {
              dashClasses = isDark
                ? `w-[12px] sm:w-[14px] h-[2px] ${isRailHovered ? 'bg-white/65' : 'bg-white/45'}`
                : `w-[12px] sm:w-[14px] h-[2px] ${isRailHovered ? 'bg-[#161619]/60' : 'bg-[#161619]/40'}`;
            }

            return (
              <li key={sec.id} className="w-full">
                <button
                  id={`nav-dot-${sec.id}`}
                  type="button"
                  onClick={() => onNavigate(sec.id)}
                  onMouseEnter={() => setHoveredId(sec.id)}
                  onMouseLeave={() =>
                    setHoveredId((prev) => (prev === sec.id ? null : prev))
                  }
                  className="group relative flex items-center justify-end w-full min-w-[44px] py-2 cursor-pointer focus:outline-none"
                  aria-label={`${sec.num} - ${label}`}
                  aria-current={isActive ? 'location' : undefined}
                  title={`${sec.num} · ${label}`}
                >
                  {/* Interactive Label Popover (High-Contrast Opaque Pill for Dark & Light) */}
                  <AnimatePresence>
                    {showTooltip && (
                      <motion.div
                        initial={{ opacity: 0, x: 8, scale: 0.96 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 8, scale: 0.96 }}
                        transition={{ duration: 0.16, ease: 'easeOut' }}
                        dir={isAr ? 'rtl' : 'ltr'}
                        className={`absolute right-full mr-2 whitespace-nowrap flex items-center gap-2 pointer-events-none px-3 py-1.5 rounded-none text-[11px] border z-50 ${
                          isDark
                            ? 'bg-[#FAF4E6] text-[#161619] border-[#f05246] shadow-[0_10px_28px_rgba(0,0,0,0.85)]'
                            : 'bg-[#161619] text-[#FAF4E6] border-[#f05246] shadow-[0_10px_28px_rgba(22,22,25,0.28)]'
                        }`}
                      >
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#f05246] shrink-0 animate-pulse" />
                        )}
                        <span
                          className={`font-mono font-bold text-[10.5px] ${
                            isDark ? 'text-[#d93e32]' : 'text-[#f05246]'
                          }`}
                        >
                          {sec.num}
                        </span>
                        <span
                          className={`${
                            isAr ? 'font-cairo font-semibold' : 'font-mono font-medium'
                          } tracking-wide text-[11px] ${
                            isDark ? 'text-[#161619]' : 'text-[#FAF4E6]'
                          }`}
                        >
                          {label}
                        </span>
                        {isActive && (
                          <span
                            className={`${
                              isAr ? 'font-cairo' : 'font-mono'
                            } text-[9.5px] px-1.5 py-0.5 rounded-none bg-[#f05246] text-white font-bold`}
                          >
                            {isAr ? 'الحالية' : 'ACTIVE'}
                          </span>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Outer Dash Indicator */}
                  <span
                    className={`block shrink-0 rounded-full transition-all duration-300 ease-out ${
                      isDark ? 'drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]' : ''
                    } ${dashClasses}`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default SidebarNav;
