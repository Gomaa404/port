import React from 'react';

interface SiteHeaderProps {
  onOpenMenu: () => void;
  onNavigate: (sectionId: string) => void;
  onLogoClick?: () => void;
  activeSection?: string;
  theme?: 'light' | 'dark';
  onThemeToggle?: (theme: 'light' | 'dark') => void;
  language?: 'ar' | 'en';
  onLanguageToggle?: (lang: 'ar' | 'en') => void;
}

const ROUTE_LABELS_AR: Record<string, string> = {
  home: '01 / الرئيسية',
  about: '02 / نبذة عني',
  process: '03 / خطوات العمل',
  projects: '04 / المشاريع',
  contact: '05 / لنتحدث',
};

const ROUTE_LABELS_EN: Record<string, string> = {
  home: '01 / HOME',
  about: '02 / ABOUT',
  process: '03 / PROCESS',
  projects: '04 / PROJECTS',
  contact: '05 / TALK',
};

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  onOpenMenu,
  onNavigate,
  onLogoClick,
  activeSection = 'projects',
  theme = 'light',
  onThemeToggle,
  language = 'ar',
  onLanguageToggle,
}) => {
  const isAr = language === 'ar';
  const isDark = theme === 'dark';

  const currentRouteText = isAr
    ? ROUTE_LABELS_AR[activeSection] || '04 / المشاريع'
    : ROUTE_LABELS_EN[activeSection] || '04 / PROJECTS';

  return (
    <header
      dir={isAr ? 'rtl' : 'ltr'}
      className={`sticky top-0 w-full z-40 transition-colors duration-200 border-b ${
        isDark
          ? 'bg-[#141117]/95 border-[#292929] text-[#f1f1ef]'
          : 'bg-white border-neutral-200 text-[#111111]'
      }`}
      data-node-id="20:889"
      data-name="01 Site header"
    >
      <div className="max-w-[1440px] mx-auto h-[96px] sm:h-[104px] lg:h-[112px] px-4 sm:px-8 lg:px-14 flex items-center justify-between gap-2 sm:gap-4 select-none">
        {/* ========================================================= */}
        {/* RIGHT (RTL Start) / LEFT (LTR Start): Brand Identity       */}
        {/* ========================================================= */}
        <div
          onClick={onLogoClick || (() => onNavigate('home'))}
          className="flex items-center gap-3 sm:gap-4 cursor-pointer group flex-shrink-0"
          data-node-id="20:890"
          data-name="Brand identity"
        >
          {/* Logo AG */}
          <span
            className={`font-dot text-[36px] sm:text-[42px] lg:text-[44px] leading-none transition-opacity group-hover:opacity-80 ${
              isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
            }`}
            data-node-id="20:891"
          >
            AG
          </span>

          {/* Name & Role */}
          <div className="flex flex-col text-right">
            <span
              className={`${
                isAr ? 'font-cairo' : 'font-mono'
              } font-semibold text-[13px] sm:text-[14px] leading-[1.3] ${
                isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
              }`}
              data-node-id="20:892"
            >
              {isAr ? 'عبدالله جمعة' : 'ABDALLAH GOMAA'}
            </span>
            <span
              className={`${
                isAr ? 'font-cairo' : 'font-mono'
              } text-[11px] sm:text-[12px] leading-[1.3] ${
                isDark ? 'text-[#8e8e88]' : 'text-[#595963]'
              }`}
              data-node-id="20:893"
            >
              {isAr ? 'مطور واجهات أمامية' : 'FRONTEND DEVELOPER'}
            </span>
          </div>
        </div>

        {/* ========================================================= */}
        {/* MIDDLE SECTION: Language, Route, Theme Controls            */}
        {/* ========================================================= */}
        <div className="hidden md:flex items-center gap-3 lg:gap-4">
          {/* Language Selector */}
          <div
            className={`flex items-center h-[36px] rounded-[18px] p-[3px] shadow-inner ${
              isDark ? 'bg-[#1f1b24]' : 'bg-[#e9e7e1]'
            }`}
            data-node-id="20:909"
            data-name="Language selector"
          >
            {/* Arabic Option */}
            <button
              onClick={() => onLanguageToggle && onLanguageToggle('ar')}
              className={`h-[30px] px-3 sm:px-3.5 rounded-[15px] font-cairo text-[12px] transition-all cursor-pointer ${
                language === 'ar'
                  ? isDark
                    ? 'bg-[#e9e7e1] text-[#161619] font-medium shadow-sm'
                    : 'bg-[#1b1820] text-[#f5f3f7] font-medium shadow-sm'
                  : isDark
                  ? 'text-[#8e8e88] hover:text-white'
                  : 'text-[#595963] hover:text-[#161619]'
              }`}
              data-node-id="20:912"
              data-name="Arabic — Language option"
            >
              عربي
            </button>

            {/* English Option */}
            <button
              onClick={() => onLanguageToggle && onLanguageToggle('en')}
              className={`h-[30px] px-2.5 sm:px-3 rounded-[15px] font-mono text-[12px] transition-all cursor-pointer ${
                language === 'en'
                  ? isDark
                    ? 'bg-[#e9e7e1] text-[#161619] font-medium shadow-sm'
                    : 'bg-[#1b1820] text-[#f5f3f7] font-medium shadow-sm'
                  : isDark
                  ? 'text-[#8e8e88] hover:text-white'
                  : 'text-[#595963] hover:text-[#161619]'
              }`}
              data-node-id="20:910"
              data-name="English — Language option"
            >
              EN
            </button>
          </div>

          {/* Current Route Indicator Pill */}
          <div
            className={`flex items-center h-[46px] sm:h-[48px] rounded-[24px] px-5 sm:px-6 gap-2.5 shadow-inner transition-colors ${
              isDark ? 'bg-[#1f1b24]' : 'bg-[#e9e7e1]'
            }`}
            data-node-id="20:894"
            data-name="Current route"
          >
            <div
              className="size-[6px] rounded-[1px] bg-[#b62f25] flex-shrink-0"
              data-node-id="20:895"
              data-name="Current location marker"
            />
            <span
              className={`${
                isAr ? 'font-cairo' : 'font-mono'
              } text-[13px] sm:text-[14px] font-medium tracking-wide ${
                isDark ? 'text-[#c2c0be]' : 'text-[#595963]'
              }`}
              data-node-id="20:896"
            >
              {currentRouteText}
            </span>
          </div>

          {/* Theme Selector (Light / Dark) */}
          <div
            className={`hidden lg:flex items-center h-[36px] rounded-[18px] p-[3px] shadow-inner ${
              isDark ? 'bg-[#1f1b24]' : 'bg-[#e9e7e1]'
            }`}
            data-node-id="20:904"
            data-name="Theme selector"
          >
            {/* Light Mode Option */}
            <button
              onClick={() => onThemeToggle && onThemeToggle('light')}
              className={`h-[30px] px-3.5 rounded-[15px] ${
                isAr ? 'font-cairo' : 'font-mono'
              } text-[12px] transition-all cursor-pointer ${
                !isDark
                  ? 'bg-[#1b1820] text-[#f5f3f7] font-medium shadow-sm'
                  : 'text-[#8e8e88] hover:text-white'
              }`}
              data-node-id="20:907"
              data-name="Light mode — Appearance option"
            >
              {isAr ? 'فاتح' : 'Light'}
            </button>

            {/* Night Mode Option */}
            <button
              onClick={() => onThemeToggle && onThemeToggle('dark')}
              className={`h-[30px] px-3.5 rounded-[15px] ${
                isAr ? 'font-cairo' : 'font-mono'
              } text-[12px] transition-all cursor-pointer ${
                isDark
                  ? 'bg-[#e9e7e1] text-[#161619] font-medium shadow-sm'
                  : 'text-[#595963] hover:text-[#161619]'
              }`}
              data-node-id="20:905"
              data-name="Night mode — Appearance option"
            >
              {isAr ? 'ليلي' : 'Dark'}
            </button>
          </div>
        </div>

        {/* ========================================================= */}
        {/* LEFT SECTION: CTA & Menu Trigger                          */}
        {/* ========================================================= */}
        <div className="flex items-center gap-4 sm:gap-6 lg:gap-8">
          {/* CTA: Let's Talk */}
          <button
            onClick={() => onNavigate('contact')}
            className="hidden sm:flex items-center gap-1.5 text-[#b62f25] hover:opacity-80 transition-all cursor-pointer group"
            data-node-id="20:897"
          >
            <span
              className={`${
                isAr ? 'font-cairo' : 'font-mono'
              } text-[14px] sm:text-[15px] font-medium`}
            >
              {isAr ? 'لنتحدث' : "LET'S TALK"}
            </span>
            <span
              className="font-sans text-[20px] sm:text-[22px] leading-none transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
              data-node-id="20:898"
            >
              {isAr ? '↖' : '↗'}
            </span>
          </button>

          {/* Menu Trigger Pill */}
          <button
            onClick={onOpenMenu}
            className="h-[50px] sm:h-[56px] rounded-[28px] bg-[#1b1820] hover:bg-black text-[#f5f3f7] pl-2 sm:pl-2.5 pr-5 sm:pr-6 py-1.5 sm:py-2 flex items-center gap-3 sm:gap-4 cursor-pointer transition-all shadow-md group flex-shrink-0"
            data-node-id="20:899"
            data-name="Menu trigger"
            aria-label="Open menu"
          >
            <span
              className={`${
                isAr ? 'font-cairo' : 'font-sans'
              } text-[15px] sm:text-[17px] font-medium tracking-wide text-[#f5f3f7]`}
              data-node-id="20:900"
            >
              {isAr ? 'القائمة' : 'MENU'}
            </span>

            <div
              className="bg-[#b62f25] group-hover:bg-[#cb362a] rounded-full size-[36px] sm:size-[40px] flex items-center justify-center transition-transform group-hover:scale-105"
              data-node-id="20:901"
              data-name="Menu icon surface"
            >
              <img
                src="/assets/four-square-menu-icon.svg"
                alt=""
                className="size-[16px] block"
                data-node-id="20:902"
                data-name="Four-square menu icon"
              />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
