import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PERSONAL_INFO, SOCIAL_LINKS } from './portfolioData';

interface SiteFooterProps {
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
  onScrollToTop?: () => void;
  id?: string;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({
  theme = 'dark',
  language = 'ar',
  onScrollToTop,
  id = 'contact',
}) => {
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const navigate = useNavigate();

  const handleScrollTop = () => {
    if (onScrollToTop) {
      onScrollToTop();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { path: '/', labelEn: 'HOME', labelAr: 'الرئيسية' },
    { path: '/projects', labelEn: 'SELECTED WORK', labelAr: 'المشاريع' },
    { path: '/about', labelEn: 'ABOUT', labelAr: 'نبذة عني' },
    { path: '/process', labelEn: 'PROCESS', labelAr: 'منهجية العمل' },
    { path: '/contact', labelEn: 'TALK', labelAr: 'تواصل معي' },
  ];

  return (
    <footer
      id={id}
      dir={isAr ? 'rtl' : 'ltr'}
      className={`w-full transition-colors duration-200 select-none ${
        isDark
          ? 'bg-[#060608] text-[#f1f1ef]'
          : 'bg-white text-[#111111]'
      }`}
      data-name="Site footer"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-20 lg:py-28 flex flex-col justify-between">
        {/* ================================================================ */}
        {/* TOP CALL TO ACTION: Big Editorial Statement                      */}
        {/* ================================================================ */}
        <div className="space-y-4 mb-16 sm:mb-20">
          <p
            className={`${
              isAr ? 'font-cairo' : 'font-mono'
            } text-[13px] sm:text-[14px] uppercase tracking-wider ${
              isDark ? 'text-[#a1a19c]' : 'text-[#6b6b66]'
            }`}
          >
            {isAr ? 'لديك فكرة أو مشروع في ذهنك؟' : 'HAVE AN IDEA OR PROJECT IN MIND?'}
          </p>

          <button
            onClick={() => {
              navigate('/contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex flex-col items-start gap-2 text-start cursor-pointer transition-opacity hover:opacity-85"
          >
            <div className="flex items-center gap-3">
              <span
                className={`${
                  isAr ? 'font-cairo font-bold' : 'font-sans font-semibold'
                } text-3xl sm:text-5xl lg:text-[56px] leading-tight ${
                  isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                }`}
              >
                {isAr ? 'لنحوّلها إلى واقع رقمي' : "LET'S MAKE IT REAL"}
              </span>
              <span className="text-2xl sm:text-4xl text-[#f05246] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                {isAr ? '↖' : '↗'}
              </span>
            </div>
            {/* Key phrase subtle accent line */}
            <div className="h-[2.5px] w-48 sm:w-64 bg-gradient-to-r from-[#f05246] via-[#f05246]/70 to-transparent rounded-full" />
          </button>
        </div>

        {/* ================================================================ */}
        {/* MAIN ROW: LOGO + NAVIGATION LINKS + SOCIAL LINKS                 */}
        {/* ================================================================ */}
        <div
          className="pt-6 pb-14 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          {/* COLUMN 1: LOGO & IDENTITY (col-span-5) */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <button
              onClick={() => {
                navigate('/');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-3 text-start cursor-pointer group"
            >
              {/* Pixel Logo */}
              <span className="font-dot text-[42px] sm:text-[50px] leading-none text-[#f05246] group-hover:scale-105 transition-transform duration-200">
                AG
              </span>
              <div className="flex flex-col">
                <span className="font-bold text-[16px] sm:text-[17px] leading-tight text-current">
                  {isAr ? PERSONAL_INFO.name : PERSONAL_INFO.nameEn}
                </span>
                <span
                  className={`text-[12px] sm:text-[13px] opacity-65 leading-tight mt-0.5 ${
                    isAr ? 'font-cairo' : 'font-mono'
                  }`}
                >
                  {isAr ? PERSONAL_INFO.role : PERSONAL_INFO.roleEn}
                </span>
              </div>
            </button>

            {/* Location & Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-[11px] sm:text-[12px] font-mono mt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>
                {isAr ? 'متاح للفرص والمشاريع الجديدة' : 'Available for opportunities'}
              </span>
            </div>
          </div>

          {/* COLUMN 2: INTERNAL PAGE LINKS (col-span-4) */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <p
              className={`${
                isAr ? 'font-cairo font-semibold' : 'font-mono'
              } text-[11px] sm:text-[12px] uppercase tracking-wider ${
                isDark ? 'text-[#888884]' : 'text-[#777770]'
              } mb-1`}
            >
              {isAr ? 'روابط الموقع' : 'PAGES'}
            </p>

            <ul className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => {
                      navigate(link.path);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`text-[13px] sm:text-[14px] hover:text-[#f05246] transition-colors cursor-pointer text-start ${
                      isDark ? 'text-[#d6d6d2]' : 'text-[#333330]'
                    } ${isAr ? 'font-cairo' : 'font-mono'}`}
                  >
                    {isAr ? link.labelAr : link.labelEn}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: CONNECT & SOCIAL LINKS (col-span-3) */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <p
              className={`${
                isAr ? 'font-cairo font-semibold' : 'font-mono'
              } text-[11px] sm:text-[12px] uppercase tracking-wider ${
                isDark ? 'text-[#888884]' : 'text-[#777770]'
              } mb-1`}
            >
              {isAr ? 'تواصل وشبكات' : 'CONNECT'}
            </p>

            <ul className="flex flex-col gap-2.5">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.name}>
                  <motion.a
                    whileHover={{ x: isAr ? -3 : 3 }}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`text-[13px] sm:text-[14px] hover:text-[#f05246] transition-colors flex items-center gap-1.5 ${
                      isDark ? 'text-[#d6d6d2]' : 'text-[#333330]'
                    } ${isAr ? 'font-cairo' : 'font-mono'}`}
                  >
                    <span>{isAr && s.labelAr ? s.labelAr : s.label}</span>
                  </motion.a>
                </li>
              ))}
              {/* WhatsApp Direct Link */}
              <li>
                <motion.a
                  whileHover={{ x: isAr ? -3 : 3 }}
                  href="https://wa.me/201119561081"
                  target="_blank"
                  rel="noreferrer"
                  className={`text-[13px] sm:text-[14px] hover:text-[#f05246] transition-colors flex items-center gap-1.5 ${
                    isDark ? 'text-[#d6d6d2]' : 'text-[#333330]'
                  } ${isAr ? 'font-cairo' : 'font-mono'}`}
                >
                  <span>{isAr ? 'واتساب ↗' : 'WhatsApp ↗'}</span>
                </motion.a>
              </li>
            </ul>
          </div>
        </div>

        {/* ================================================================ */}
        {/* BOTTOM BAR: Copyright & Scroll to Top                            */}
        {/* ================================================================ */}
        <div
          className={`pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] sm:text-[13px] ${
            isDark
              ? 'text-[#888884]'
              : 'text-neutral-600'
          } ${isAr ? 'font-cairo' : 'font-mono'}`}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span>
              © {new Date().getFullYear()} {isAr ? PERSONAL_INFO.name : PERSONAL_INFO.nameEn}.
            </span>
            <span className="opacity-60">•</span>
            <span>
              {isAr ? 'جميع الحقوق محفوظة.' : 'ALL RIGHTS RESERVED.'}
            </span>
          </div>

          <button
            onClick={handleScrollTop}
            className="flex items-center gap-1.5 hover:text-[#f05246] transition-colors cursor-pointer group"
          >
            <span className={isAr ? 'font-cairo' : 'font-mono'}>
              {isAr ? 'العودة للأعلى' : 'BACK TO TOP'}
            </span>
            <span className="transition-transform group-hover:-translate-y-1 text-[#f05246]">
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
