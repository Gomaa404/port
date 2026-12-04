import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Mail, ArrowUp } from 'lucide-react';
import { SiGithub, SiStackoverflow, SiWhatsapp } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa6';
import { PERSONAL_INFO, SOCIAL_LINKS } from './portfolioData';
import { smoothScrollToSectionId, smoothScrollToTop } from './utils/smoothScroll';
import { normalizePath, PATH_TO_SECTION, SECTION_TO_PATH } from './utils/routes';

interface SiteFooterProps {
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
  onScrollToTop?: () => void;
  id?: string;
}

const SOCIAL_ICON_MAP: Record<string, React.ComponentType<{ size?: string | number; className?: string }>> = {
  GitHub: SiGithub,
  LinkedIn: FaLinkedinIn,
  'Stack Overflow': SiStackoverflow,
  Email: Mail,
};

export const SiteFooter: React.FC<SiteFooterProps> = ({
  theme = 'dark',
  language = 'ar',
  onScrollToTop,
  id = 'site-footer',
}) => {
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const navigate = useNavigate();
  const location = useLocation();

  const handleScrollTop = () => {
    if (onScrollToTop) {
      onScrollToTop();
    } else {
      smoothScrollToTop();
    }
  };

  const handleScrollToContact = () => {
    const clean = normalizePath(location.pathname);
    if (clean === '/contact') {
      smoothScrollToTop();
    } else {
      navigate('/contact');
      smoothScrollToTop();
    }
  };

  const handleNavClick = (item: { sectionId?: string; path?: string }) => {
    const clean = normalizePath(location.pathname);

    if (item.path) {
      if (clean === item.path) {
        smoothScrollToTop();
      } else {
        navigate(item.path);
        smoothScrollToTop();
      }
      return;
    }

    if (item.sectionId) {
      const targetPath = SECTION_TO_PATH[item.sectionId] || '/';
      const onHomeView = Boolean(PATH_TO_SECTION[clean]);

      if (onHomeView && clean === targetPath) {
        if (item.sectionId === 'hero') {
          smoothScrollToTop();
        } else {
          smoothScrollToSectionId(item.sectionId);
        }
      } else {
        navigate(targetPath, { state: { scrollTo: item.sectionId } });
      }
    }
  };

  const navLinks: Array<{
    key: string;
    labelEn: string;
    labelAr: string;
    sectionId?: string;
    path?: string;
  }> = [
    { key: 'hero', sectionId: 'hero', labelEn: 'HOME', labelAr: 'الرئيسية' },
    { key: 'tools', sectionId: 'tools', labelEn: 'TECH STACK', labelAr: 'الأدوات' },
    { key: 'skills', sectionId: 'skills', labelEn: 'CAPABILITIES', labelAr: 'ما أقدمه' },
    { key: 'selected-work', sectionId: 'selected-work', labelEn: 'SELECTED WORK', labelAr: 'أعمال مختارة' },
    { key: 'about-preview', sectionId: 'about-preview', labelEn: 'ABOUT', labelAr: 'مين عبدالله؟' },
    { key: 'showcase-bridge', sectionId: 'showcase-bridge', labelEn: 'LIVE SCREENS', labelAr: 'شاشات الأعمال' },
    { key: '/contact', path: '/contact', labelEn: "LET'S TALK", labelAr: 'لنتحدث معاً' },
    { key: '/projects', path: '/projects', labelEn: 'ALL PROJECTS', labelAr: 'كل المشاريع' },
    { key: '/updates', path: '/updates', labelEn: 'UPDATES', labelAr: 'التحديثات' },
  ];

  const socialItems = [
    ...SOCIAL_LINKS.map((s) => ({
      name: s.name,
      url: s.url,
      labelEn: s.name,
      labelAr: (s.labelAr || s.name).replace(/\s*[↗↖]/g, '').trim(),
      Icon: SOCIAL_ICON_MAP[s.name] || Mail,
    })),
    {
      name: 'WhatsApp',
      url: PERSONAL_INFO.whatsappUrl,
      labelEn: 'WhatsApp',
      labelAr: 'واتساب',
      Icon: SiWhatsapp,
    },
  ];

  const hairlineClass = isDark ? 'border-white/10' : 'border-[#161619]/10';

  return (
    <footer
      id={id}
      dir={isAr ? 'rtl' : 'ltr'}
      className={`w-full transition-colors duration-200 select-none ${
        isDark
          ? 'bg-[#060608] text-[#f1f1ef] border-t border-white/15'
          : 'bg-[#FAF4E6] text-[#111111]'
      }`}
      data-name="Site footer"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-[72px] lg:px-20 xl:px-24 py-8 sm:py-9 lg:py-10">
        {/* TOP COMPACT CTA ROW */}
        <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-5 border-b ${hairlineClass}`}>
          <div>
            <p
              className={`${
                isAr ? 'font-cairo' : 'font-mono'
              } text-[11px] sm:text-[12px] uppercase tracking-wider mb-1 ${
                isDark ? 'text-[#a1a19c]' : 'text-[#6b6b66]'
              }`}
            >
              {isAr ? 'لديك فكرة أو مشروع في ذهنك؟' : 'HAVE AN IDEA OR PROJECT IN MIND?'}
            </p>

            <button
              type="button"
              onClick={handleScrollToContact}
              className="group inline-flex flex-col items-start text-start cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`${
                    isAr ? 'font-cairo font-bold' : 'font-sans font-semibold'
                  } text-xl sm:text-2xl lg:text-[26px] leading-tight transition-colors group-hover:text-[#f05246] ${
                    isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                  }`}
                >
                  {isAr ? 'لنحوّلها إلى واقع رقمي' : "LET'S MAKE IT REAL"}
                </span>
                <span className="text-lg sm:text-xl text-[#f05246] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  {isAr ? '↖' : '↗'}
                </span>
              </div>
              <div className="h-[2px] w-28 sm:w-36 mt-1 bg-gradient-to-r from-[#f05246] via-[#f05246]/70 to-transparent rounded-none" />
            </button>
          </div>
        </div>

        {/* MAIN COMPACT ROW: IDENTITY + INTERNAL LINKS + ICON SOCIALS */}
        <div className="pb-5 grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-8 items-center">
          {/* Brand Identity */}
          <div className="md:col-span-4 flex items-center">
            <button
              type="button"
              onClick={() => {
                navigate('/');
                smoothScrollToTop();
              }}
              className="flex items-center gap-3 text-start cursor-pointer group"
            >
              <span className="font-dot text-[34px] sm:text-[38px] leading-none text-[#f05246] group-hover:scale-105 transition-transform duration-200">
                AG
              </span>
              <div className="flex flex-col">
                <span className="font-bold text-[14px] sm:text-[15px] leading-tight text-current">
                  {isAr ? PERSONAL_INFO.name : PERSONAL_INFO.nameEn}
                </span>
                <span
                  className={`text-[11px] sm:text-[12px] leading-tight mt-0.5 ${
                    isDark ? 'text-[#a3a39d]' : 'text-[#5c574e]'
                  } ${isAr ? 'font-cairo' : 'font-mono'}`}
                >
                  {isAr ? PERSONAL_INFO.role : PERSONAL_INFO.roleEn}
                </span>
              </div>
            </button>
          </div>

          {/* Internal Page & Section Links */}
          <div className="md:col-span-5 flex flex-col gap-2">
            <p
              className={`${
                isAr ? 'font-cairo font-semibold' : 'font-mono'
              } text-[10px] sm:text-[11px] uppercase tracking-wider ${
                isDark ? 'text-[#969690]' : 'text-[#666056]'
              }`}
            >
              {isAr ? 'روابط الموقع' : 'PAGES'}
            </p>
            <ul className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-4 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.key}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link)}
                    className={`text-[12px] sm:text-[13px] hover:text-[#f05246] transition-colors cursor-pointer text-start ${
                      isDark ? 'text-[#d6d6d2]' : 'text-[#2a2722]'
                    } ${isAr ? 'font-cairo' : 'font-mono'}`}
                  >
                    {isAr ? link.labelAr : link.labelEn}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Social Icons Only */}
          <div className="md:col-span-3 flex flex-col md:items-end gap-1.5">
            <p
              className={`${
                isAr ? 'font-cairo font-semibold' : 'font-mono'
              } text-[10px] sm:text-[11px] uppercase tracking-wider ${
                isDark ? 'text-[#969690]' : 'text-[#666056]'
              }`}
            >
              {isAr ? 'تواصل وشبكات' : 'CONNECT'}
            </p>
            <ul className="flex flex-wrap items-center gap-2">
              {socialItems.map(({ name, url, labelAr, labelEn, Icon }) => {
                const titleText = isAr ? labelAr : labelEn;
                return (
                  <li key={name}>
                    <a
                      href={url}
                      target={name === 'Email' ? undefined : '_blank'}
                      rel={name === 'Email' ? undefined : 'noreferrer'}
                      aria-label={titleText}
                      title={titleText}
                      className={`size-9 sm:size-10 rounded-none flex items-center justify-center border border-transparent active:border-white active:ring-2 active:ring-white transition-colors duration-150 ${
                        isDark
                          ? 'bg-[#121217] text-[#e5e5e0] hover:bg-[#f05246] hover:text-white'
                          : 'bg-[#e8decb] text-[#161619] hover:bg-[#f05246] hover:text-white'
                      }`}
                    >
                      <Icon size={17} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT BAR */}
        <div
          className={`pt-4 border-t ${hairlineClass} flex flex-wrap items-center justify-between gap-3 text-[11px] sm:text-[12px] ${
            isDark ? 'text-[#969690]' : 'text-[#666056]'
          } ${isAr ? 'font-cairo' : 'font-mono'}`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span>
              © {new Date().getFullYear()} {isAr ? PERSONAL_INFO.name : PERSONAL_INFO.nameEn}.
            </span>
            <span className="opacity-60">•</span>
            <span>{isAr ? 'جميع الحقوق محفوظة.' : 'ALL RIGHTS RESERVED.'}</span>
          </div>

          <button
            type="button"
            onClick={handleScrollTop}
            className="inline-flex items-center gap-1.5 hover:text-[#f05246] transition-colors cursor-pointer group"
          >
            <span>{isAr ? 'العودة للأعلى' : 'BACK TO TOP'}</span>
            <ArrowUp size={13} className="text-[#f05246] transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
