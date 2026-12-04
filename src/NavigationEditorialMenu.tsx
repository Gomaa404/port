import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { PERSONAL_INFO, SOCIAL_LINKS } from './portfolioData';
import { smoothScrollToSectionId } from './utils/smoothScroll';

interface NavigationEditorialMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activePath?: string;
  language?: 'ar' | 'en';
  onLanguageToggle?: (lang: 'ar' | 'en') => void;
}

export interface MenuItem {
  num: string;
  nameEn: string;
  nameAr: string;
  path: string;
  isDownload?: boolean;
}

export const MENU_ITEMS: MenuItem[] = [
  { num: '01', nameEn: 'Home', nameAr: 'الرئيسية', path: '/' },
  { num: '02', nameEn: 'Projects', nameAr: 'المشاريع', path: '/projects' },
];

export const NavigationEditorialMenu: React.FC<NavigationEditorialMenuProps> = ({
  isOpen,
  onClose,
  activePath = '/',
  language = 'ar',
  onLanguageToggle,
}) => {
  const isAr = language === 'ar';
  const navigate = useNavigate();
  const location = useLocation();

  const initialIndex = MENU_ITEMS.findIndex(m => m.path === activePath);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(
    initialIndex >= 0 ? initialIndex : 0
  );
  const [isCrossFading, setIsCrossFading] = useState(false);

  // Smooth gentle dissolve on language change
  useEffect(() => {
    setIsCrossFading(true);
    const timer = setTimeout(() => setIsCrossFading(false), 220);
    return () => clearTimeout(timer);
  }, [language]);

  // Prevent background scrolling when menu is open & listen for Escape key
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleItemClick = (item: MenuItem) => {
    if (item.isDownload) {
      const a = document.createElement('a');
      a.href = PERSONAL_INFO.cvUrl;
      a.download = 'Abdallah_Mohamedgomaa_CV.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      onClose();
      return;
    }

    navigate(item.path);
    onClose();
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 h-screen h-[100dvh] w-screen overflow-y-auto lg:overflow-hidden bg-[#e8e7e0] text-[#161616] animate-in fade-in duration-300 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      data-node-id="20:808"
      data-name="09 · Menu open · ar · night"
    >
      <div
        className={`h-full w-full flex flex-col lg:flex-row max-w-[1440px] mx-auto shadow-2xl relative overflow-hidden transition-all duration-200 ease-in-out ${
          isCrossFading ? 'opacity-0 scale-[0.995]' : 'opacity-100 scale-100'
        }`}
      >
        {/* ========================================================= */}
        {/* MENU & NAVIGATION PANEL                                   */}
        {/* ========================================================= */}
        <div className="w-full lg:w-[65%] xl:w-[960px] bg-[#e8e7e0] h-full flex flex-col justify-between p-4 sm:p-6 lg:p-7 xl:p-9 overflow-hidden flex-shrink-0">
          {/* Top Masthead */}
          <div className="flex-shrink-0">
            <div className="flex items-center justify-between pb-3 sm:pb-4">
              <div className="flex items-center gap-4 sm:gap-6">
                <button
                  onClick={() => {
                    navigate('/');
                    onClose();
                  }}
                  className="font-dot text-[#161619] text-[34px] sm:text-[40px] xl:text-[44px] leading-none hover:text-[#f05246] transition-colors cursor-pointer"
                >
                  AG
                </button>
                <div>
                  <p
                    className={`${
                      isAr ? 'font-cairo font-bold' : 'font-mono'
                    } text-[#161619] text-[12px] sm:text-[13px] tracking-wide`}
                  >
                    {isAr ? PERSONAL_INFO.name : PERSONAL_INFO.nameEn}
                  </p>
                  <p
                    className={`${
                      isAr ? 'font-cairo' : 'font-mono'
                    } text-[#55554f] text-[10px] sm:text-[11px] tracking-wider`}
                  >
                    {isAr ? PERSONAL_INFO.role : PERSONAL_INFO.roleEn}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 sm:gap-3.5">
                {/* Language Selector Inside Menu */}
                {onLanguageToggle && (
                  <div className="flex items-center h-[32px] rounded-none bg-[#dcdbd3] p-[2px] text-xs">
                    <button
                      onClick={() => onLanguageToggle('ar')}
                      className={`h-[28px] px-2.5 rounded-none font-cairo transition-colors cursor-pointer active:ring-1 active:ring-white ${
                        isAr
                          ? 'bg-[#f05246] text-white font-bold'
                          : 'text-[#595963] hover:text-[#161619]'
                      }`}
                    >
                      عربي
                    </button>
                    <button
                      onClick={() => onLanguageToggle('en')}
                      className={`h-[28px] px-2 rounded-none font-mono transition-colors cursor-pointer active:ring-1 active:ring-white ${
                        !isAr
                          ? 'bg-[#f05246] text-white font-bold'
                          : 'text-[#595963] hover:text-[#161619]'
                      }`}
                    >
                      EN
                    </button>
                  </div>
                )}

                <div
                  className={`hidden sm:block ${
                    isAr ? 'font-cairo' : 'font-mono'
                  } text-[#55554f] text-[12px] sm:text-[13px]`}
                >
                  {isAr ? 'فهرس الموقع / 03' : 'SITE INDEX / 03'}
                </div>

                {/* Mobile close button */}
                <button
                  onClick={onClose}
                  className="lg:hidden rounded-none bg-[#111114] text-white px-3 py-1.5 text-xs font-mono flex items-center gap-1.5 border border-transparent active:border-white active:ring-2 active:ring-white cursor-pointer"
                  aria-label="Close menu"
                >
                  <span className={isAr ? 'font-cairo' : 'font-sans'}>
                    {isAr ? 'إغلاق' : 'CLOSE'}
                  </span>
                  <span className="text-[#f05246] font-bold">✕</span>
                </button>
              </div>
            </div>

            {/* Eyebrow */}
            <p
              className={`${
                isAr ? 'font-cairo' : 'font-mono'
              } text-[#55554f] text-[11px] sm:text-[12px] xl:text-[13px] mt-2 mb-1 sm:mt-2.5 sm:mb-1.5`}
            >
              {isAr ? 'استكشف صفحات الموقع' : 'EXPLORE WEBSITE'}
            </p>
          </div>

          {/* Menu Rows (01 to 08 + CV) */}
          <div className="flex-1 min-h-0 flex flex-col justify-between py-1 gap-0.5 sm:gap-1">
            {MENU_ITEMS.map((item, index) => {
              const isHovered = hoveredIdx === index;
              const isActive = activePath === item.path;
              const itemName = isAr ? item.nameAr : item.nameEn;

              return (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, x: isAr ? 16 : -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.02 + index * 0.02, duration: 0.22, ease: 'easeOut' }}
                  onMouseEnter={() => setHoveredIdx(index)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => handleItemClick(item)}
                  className={`flex-1 min-h-[34px] max-h-[60px] xl:max-h-[68px] rounded-none border border-transparent px-3 sm:px-5 flex items-center justify-between cursor-pointer shadow-none transition-colors duration-150 active:border-white active:ring-2 active:ring-white ${
                    isActive || isHovered
                      ? 'bg-[#161619]'
                      : 'bg-transparent hover:bg-[#161619]/90'
                  }`}
                >
                  {/* Number & Title */}
                  <div className="flex items-center gap-4 sm:gap-8 xl:gap-12 min-w-0">
                    <span
                      className={`font-mono text-[11px] sm:text-[12px] xl:text-[13px] w-5 sm:w-6 flex-shrink-0 transition-colors ${
                        isActive || isHovered ? 'text-white/80' : 'text-[#62625b]'
                      }`}
                    >
                      {item.num}
                    </span>
                    <span
                      className={`leading-none truncate transition-all ${
                        isActive || isHovered
                          ? `${
                              isAr ? 'font-cairo font-bold' : 'font-dot'
                            } text-white text-[clamp(18px,2.8vh,36px)] xl:text-[clamp(22px,3.4vh,44px)] tracking-normal`
                          : `${
                              isAr ? 'font-cairo font-medium' : 'font-sans font-normal'
                            } text-[#161619] text-[clamp(18px,2.8vh,36px)] xl:text-[clamp(22px,3.4vh,44px)] tracking-[-1px] xl:tracking-[-1.5px]`
                      }`}
                    >
                      {itemName}
                    </span>
                  </div>

                  {/* Arrow or Download icon */}
                  <span
                    className={`text-[clamp(16px,2.2vh,24px)] xl:text-[clamp(18px,2.6vh,28px)] leading-none transition-all flex-shrink-0 transform ${
                      isActive || isHovered
                        ? 'text-[#f05246] translate-x-1 -translate-y-1'
                        : 'text-[#161619]'
                    }`}
                  >
                    {item.isDownload ? '↓' : isAr ? '↖' : '↗'}
                  </span>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Space & Note */}
          <div className="flex-shrink-0 pt-3 sm:pt-4">
            <p
              className={`${
                isAr ? 'font-cairo' : 'font-mono'
              } text-[#55554f] text-[11px] sm:text-[12px] xl:text-[13px]`}
            >
              {isAr ? '02 صفحات. رؤية واحدة.' : '02 PAGES. ONE VISION.'}
            </p>
          </div>
        </div>

        {/* ========================================================= */}
        {/* CONTACT & IDENTITY PANEL                                  */}
        {/* ========================================================= */}
        <div
          className="w-full lg:w-[35%] xl:w-[480px] bg-[#111114] text-[#f1f1ef] h-full flex flex-col justify-between p-4 sm:p-6 lg:p-7 xl:p-9 overflow-hidden flex-shrink-0"
        >
          {/* Top Close Button (Desktop) */}
          <div className="flex-shrink-0 flex justify-end pb-1 sm:pb-2">
            <button
              onClick={onClose}
              className="bg-[#e8e7e0] hover:bg-white transition-colors h-[46px] sm:h-[50px] rounded-none pl-5 pr-1.5 py-1 flex items-center justify-between gap-3 cursor-pointer group border border-transparent active:border-white active:ring-2 active:ring-white shadow-none"
              aria-label="Close menu"
            >
              <span
                className={`${
                  isAr ? 'font-cairo' : 'font-sans'
                } font-normal text-[#161619] text-[14px] sm:text-[15px] tracking-wide px-1`}
              >
                {isAr ? 'إغلاق' : 'CLOSE'}
              </span>
              <div
                className="bg-[#f05246] group-hover:bg-[#ff6457] rounded-none size-[34px] sm:size-[38px] flex items-center justify-center transition-colors flex-shrink-0"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="#151515"
                  strokeWidth="2.2"
                  className="transition-transform group-hover:rotate-90 duration-200"
                >
                  <path d="M2 2L8 8M8 8L14 14M8 8L14 2M8 8L2 14" />
                </svg>
              </div>
            </button>
          </div>

          {/* Middle: Brand Statement & Action */}
          <div className="flex-1 min-h-0 flex flex-col justify-center my-auto py-1 sm:py-2">
            <p
              className={`${
                isAr ? 'font-cairo' : 'font-mono'
              } text-white/75 text-[11px] sm:text-[12px] xl:text-[13px] mb-1 sm:mb-2`}
            >
              {isAr ? 'لديك فكرة في ذهنك؟' : 'HAVE AN IDEA IN MIND?'}
            </p>

            <div
              className={`${
                isAr ? 'font-cairo font-bold' : 'font-dot'
              } text-white text-[clamp(26px,4.2vh,48px)] xl:text-[clamp(30px,5vh,56px)] leading-[1.1] mb-2 sm:mb-4 select-none`}
            >
              <p>{isAr ? 'لنبنِ' : 'LET’S'}</p>
              <p>{isAr ? 'معاً' : 'BUILD'}</p>
              <p>{isAr ? 'ما هو' : 'WHAT’S'}</p>
              <p>{isAr ? 'قادم.' : 'NEXT.'}</p>
            </div>

            <button
              onClick={() => {
                onClose();
                if (location.pathname === '/') {
                  smoothScrollToSectionId('contact');
                } else {
                  navigate('/', { state: { scrollTo: 'contact' } });
                }
              }}
              className="w-full rounded-none bg-[#f05246] hover:bg-[#dc4438] h-[48px] sm:h-[54px] px-6 flex items-center justify-between text-white font-medium text-[14px] sm:text-[15px] cursor-pointer border border-transparent active:border-white active:ring-2 active:ring-white shadow-none transition-colors group"
            >
              <span className={isAr ? 'font-cairo font-bold' : 'font-sans'}>
                {isAr ? 'لنبدأ مشروعاً' : 'START A PROJECT'}
              </span>
              <span className="text-[20px] sm:text-[24px] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                {isAr ? '↖' : '↗'}
              </span>
            </button>
          </div>

          {/* Bottom: Social Links & Direct Mail */}
          <div className="flex-shrink-0 pt-4 space-y-1.5 sm:space-y-2">
            <p
              className={`${
                isAr ? 'font-cairo' : 'font-mono'
              } text-white/75 text-[10px] sm:text-[11px] uppercase tracking-wider`}
            >
              {isAr ? 'روابط أخرى' : 'OTHER LINKS'}
            </p>
            <div className={`space-y-0.5 sm:space-y-1 ${isAr ? 'font-cairo' : 'font-sans'} text-[clamp(14px,1.8vh,16px)]`}>
              {SOCIAL_LINKS.map(s => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between text-[#f1f1ef] hover:text-[#f05246] transition-colors py-0.5 leading-tight group"
                >
                  <span>{isAr && s.labelAr ? s.labelAr : s.label}</span>
                  <span className="text-xs transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    {isAr ? '↖' : '↗'}
                  </span>
                </a>
              ))}
            </div>

            <p
              className={`${
                isAr ? 'font-cairo' : 'font-mono'
              } text-white/75 text-[10px] sm:text-[11px] pt-1 tracking-wider`}
            >
              {isAr ? 'التصميم والتطوير' : 'DESIGN & ENGINEERING'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
