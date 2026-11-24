import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SiteHeader } from '../SiteHeader';
import { SiteFooter } from '../SiteFooter';
import { PERSONAL_INFO, PROJECTS } from '../portfolioData';

interface HomePageProps {
  theme?: 'light' | 'dark';
  onThemeToggle?: (theme: 'light' | 'dark') => void;
  language?: 'ar' | 'en';
  onLanguageToggle?: (lang: 'ar' | 'en') => void;
  onOpenMenu: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  theme = 'dark',
  onThemeToggle,
  language = 'ar',
  onLanguageToggle,
  onOpenMenu,
}) => {
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const navigate = useNavigate();

  // Pick the top 2 featured projects for the home page showcase
  const featuredProjects = PROJECTS.slice(0, 2);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      dir={isAr ? 'rtl' : 'ltr'}
      className={`min-h-screen flex flex-col justify-between transition-colors duration-200 ${
        isDark ? 'bg-[#08090b] text-[#f1f1ef]' : 'bg-white text-[#111111]'
      }`}
      data-node-id="20:715"
      data-name="01 · Home · ar · night · /"
    >
      {/* 01 Site header */}
      <SiteHeader
        activeSection="home"
        theme={theme}
        onThemeToggle={onThemeToggle}
        language={language}
        onLanguageToggle={onLanguageToggle}
        onOpenMenu={onOpenMenu}
        onNavigate={(path) => navigate(path === 'home' ? '/' : `/${path}`)}
      />

      <main className="flex-1 w-full max-w-[1440px] mx-auto">
        {/* ========================================================= */}
        {/* 02 Hero                                                   */}
        {/* ========================================================= */}
        <section
          className="relative w-full px-6 sm:px-10 lg:px-14 pt-10 sm:pt-14 pb-16 lg:pb-24 overflow-hidden"
          data-node-id="20:741"
          data-name="02 Hero"
        >
          <div className="flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-14">
            {/* Left/Right Text Column */}
            <div className="flex-1 max-w-[850px]">
              <p
                className={`${
                  isAr ? 'font-cairo' : 'font-mono'
                } text-[13px] sm:text-[15px] uppercase tracking-wider mb-4 lg:mb-6 ${
                  isDark ? 'text-[#b1b1ac]' : 'text-[#62625b]'
                }`}
                data-node-id="20:742"
              >
                {isAr
                  ? 'مرحبًا، أنا مطور واجهات أمامية'
                  : 'HELLO, I’M A FRONTEND DEVELOPER'}
              </p>

              <h1
                className={`${
                  isAr ? 'font-cairo font-medium' : 'font-sans font-medium'
                } text-5xl sm:text-7xl lg:text-[78px] xl:text-[85px] leading-[1.12] tracking-tight mb-6 sm:mb-8 select-none`}
              >
                <span>{isAr ? 'عبدالله' : 'ABDALLAH'}</span>
                <br />
                <span className="text-[#f36b60]">
                  {isAr ? 'جمعة.' : 'GOMAA.'}
                </span>
              </h1>

              <p
                className={`${
                  isAr ? 'font-cairo' : 'font-sans'
                } text-xl sm:text-2xl lg:text-[26px] leading-[1.4] mb-8 sm:mb-10 max-w-[720px] ${
                  isDark ? 'text-[#b1b1ac]' : 'text-[#4e4e55]'
                }`}
                data-node-id="20:745"
              >
                {isAr
                  ? 'أحوّل الأفكار والتصاميم إلى تجارب ويب متجاوبة ومدروسة التفاصيل.'
                  : 'Turning concepts and designs into responsive, crafted web applications.'}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => navigate('/projects')}
                  className="h-[54px] sm:h-[58px] px-8 rounded-lg bg-[#f36b60] hover:bg-[#e0584d] text-[#170d0d] font-bold text-[16px] sm:text-[17px] flex items-center gap-2 cursor-pointer transition-all shadow-md group"
                  data-node-id="20:746"
                  data-name="View work — Primary action"
                >
                  <span className={isAr ? 'font-cairo' : 'font-mono'}>
                    {isAr ? 'شاهد أعمالي' : 'VIEW MY WORK'}
                  </span>
                  <span className="text-xl transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    {isAr ? '↖' : '↗'}
                  </span>
                </button>

                <button
                  onClick={() => navigate('/contact')}
                  className={`h-[54px] sm:h-[58px] px-8 rounded-lg border text-[16px] sm:text-[17px] flex items-center gap-2 cursor-pointer transition-colors ${
                    isDark
                      ? 'border-[#55555d] hover:border-white text-[#f1f1ef]'
                      : 'border-[#e5e5e5] hover:border-black text-[#161619]'
                  }`}
                  data-node-id="20:748"
                  data-name="Get in touch — Secondary action"
                >
                  <span className={isAr ? 'font-cairo' : 'font-mono'}>
                    {isAr ? 'لنتحدث' : "LET'S TALK"}
                  </span>
                  <span className="text-xl">
                    {isAr ? '↖' : '↗'}
                  </span>
                </button>
              </div>
            </div>

            {/* Frontend Statement Banner Card */}
            <div
              className={`w-full lg:w-[420px] shrink-0 p-8 sm:p-10 rounded-2xl flex flex-col justify-between min-h-[380px] lg:min-h-[430px] border shadow-xl ${
                isDark
                  ? 'bg-[#21182c] border-[#392b4a] text-[#d1b8e6]'
                  : 'bg-[#ede5f7] border-[#d8c7ed] text-[#422c5e]'
              }`}
              data-node-id="20:750"
              data-name="Frontend statement"
            >
              <div>
                <p
                  className={`${
                    isAr ? 'font-cairo' : 'font-mono'
                  } text-[14px] sm:text-[15px] uppercase tracking-wider mb-6 opacity-90`}
                  data-node-id="20:751"
                >
                  {isAr ? 'حيث يلتقي التصميم بالتطوير' : 'DESIGN MEETS CODE'}
                </p>

                <div
                  className={`${
                    isAr ? 'font-cairo font-medium' : 'font-sans font-bold'
                  } text-5xl sm:text-6xl lg:text-[68px] leading-[1.15] select-none`}
                  data-node-id="20:752"
                >
                  <p>{isAr ? 'واجهات' : 'FRONTEND'}</p>
                  <p className="text-[#f36b60]">{isAr ? 'أمامية.' : 'CRAFT.'}</p>
                </div>
              </div>

              <div className="pt-6 border-t border-current/20">
                <p
                  className={`${
                    isAr ? 'font-cairo' : 'font-mono'
                  } text-[15px] sm:text-[16px] leading-relaxed`}
                  data-node-id="20:754"
                >
                  {isAr
                    ? 'واجهات مدروسة. وتنفيذ متقن.'
                    : 'Modern structure. Precise execution.'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 03 Introduction                                           */}
        {/* ========================================================= */}
        <section
          className={`w-full px-6 sm:px-10 lg:px-14 py-16 lg:py-20 border-t ${
            isDark ? 'border-[#34343b]' : 'border-[#e5e5e5]'
          }`}
          data-node-id="20:755"
          data-name="03 Introduction"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-3">
              <p
                className={`${
                  isAr ? 'font-cairo' : 'font-mono'
                } text-[14px] sm:text-[15px] text-[#f36b60] uppercase tracking-wider`}
                data-node-id="20:757"
              >
                {isAr ? '01 / نبذة عني' : '01 / ABOUT'}
              </p>
            </div>

            <div className="lg:col-span-9 space-y-6">
              <h2
                className={`${
                  isAr ? 'font-cairo font-medium' : 'font-sans font-medium'
                } text-2xl sm:text-3xl lg:text-[34px] leading-snug`}
                data-node-id="20:758"
              >
                {isAr
                  ? 'أبني واجهات يراها الناس ويستخدمونها ويتذكّرونها.'
                  : 'Building interfaces people interact with, enjoy, and remember.'}
              </h2>

              <p
                className={`text-base sm:text-lg lg:text-[19px] leading-relaxed ${
                  isDark ? 'text-[#b1b1ac]' : 'text-[#595963]'
                }`}
                data-node-id="20:759"
              >
                {PERSONAL_INFO.bio}
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 04 Capabilities                                           */}
        {/* ========================================================= */}
        <section
          className={`w-full px-6 sm:px-10 lg:px-14 py-16 lg:py-20 border-t ${
            isDark ? 'border-[#34343b]' : 'border-[#e5e5e5]'
          }`}
          data-node-id="20:760"
          data-name="04 Capabilities"
        >
          <p
            className={`${
              isAr ? 'font-cairo' : 'font-mono'
            } text-[14px] sm:text-[15px] text-[#f36b60] uppercase tracking-wider mb-8 lg:mb-12`}
            data-node-id="20:762"
          >
            {isAr ? '02 / ما أقدّمه' : '02 / CAPABILITIES'}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Card 01 */}
            <div
              className={`p-6 sm:p-8 rounded-xl border flex flex-col justify-between min-h-[220px] transition-all hover:border-[#f36b60]/60 ${
                isDark
                  ? 'bg-[#141418] border-[#34343b]'
                  : 'bg-[#ffffff] border-[#e5e5e5]'
              }`}
              data-node-id="20:763"
            >
              <div>
                <span className="font-mono text-xs sm:text-sm text-[#f36b60] font-bold block mb-3">
                  01
                </span>
                <h3
                  className={`${
                    isAr ? 'font-cairo font-bold' : 'font-sans font-bold'
                  } text-xl sm:text-2xl mb-3`}
                >
                  {isAr ? 'واجهات متجاوبة' : 'Responsive UIs'}
                </h3>
                <p
                  className={`text-sm sm:text-base leading-relaxed ${
                    isDark ? 'text-[#b1b1ac]' : 'text-[#595963]'
                  }`}
                >
                  {isAr
                    ? 'تخطيطات مدروسة لشاشات الكمبيوتر والأجهزة اللوحية والهواتف.'
                    : 'Thoughtful layouts crafted seamlessly for mobile, tablet, and desktop.'}
                </p>
              </div>
              <p className="font-mono text-xs text-[#f36b60] mt-6 tracking-wider">
                HTML / CSS / JAVASCRIPT
              </p>
            </div>

            {/* Card 02 */}
            <div
              className={`p-6 sm:p-8 rounded-xl border flex flex-col justify-between min-h-[220px] transition-all hover:border-[#f36b60]/60 ${
                isDark
                  ? 'bg-[#141418] border-[#34343b]'
                  : 'bg-[#ffffff] border-[#e5e5e5]'
              }`}
              data-node-id="20:768"
            >
              <div>
                <span className="font-mono text-xs sm:text-sm text-[#f36b60] font-bold block mb-3">
                  02
                </span>
                <h3
                  className={`${
                    isAr ? 'font-cairo font-bold' : 'font-sans font-bold'
                  } text-xl sm:text-2xl mb-3`}
                >
                  {isAr ? 'مكونات قابلة للتطوير' : 'Scalable Architecture'}
                </h3>
                <p
                  className={`text-sm sm:text-base leading-relaxed ${
                    isDark ? 'text-[#b1b1ac]' : 'text-[#595963]'
                  }`}
                >
                  {isAr
                    ? 'مكونات قابلة لإعادة الاستخدام تحافظ على اتساق التجربة مع نموها.'
                    : 'Reusable, modular component systems maintaining consistency as apps grow.'}
                </p>
              </div>
              <p className="font-mono text-xs text-[#f36b60] mt-6 tracking-wider">
                REACT / NEXT.JS / TYPESCRIPT
              </p>
            </div>

            {/* Card 03 */}
            <div
              className={`p-6 sm:p-8 rounded-xl border flex flex-col justify-between min-h-[220px] transition-all hover:border-[#f36b60]/60 ${
                isDark
                  ? 'bg-[#141418] border-[#34343b]'
                  : 'bg-[#ffffff] border-[#e5e5e5]'
              }`}
              data-node-id="20:773"
            >
              <div>
                <span className="font-mono text-xs sm:text-sm text-[#f36b60] font-bold block mb-3">
                  03
                </span>
                <h3
                  className={`${
                    isAr ? 'font-cairo font-bold' : 'font-sans font-bold'
                  } text-xl sm:text-2xl mb-3`}
                >
                  {isAr ? 'تفاصيل تصنع الفارق' : 'Performance & Details'}
                </h3>
                <p
                  className={`text-sm sm:text-base leading-relaxed ${
                    isDark ? 'text-[#b1b1ac]' : 'text-[#595963]'
                  }`}
                >
                  {isAr
                    ? 'تفاعلات واضحة وسهولة في الوصول ولمسات نهائية مدروسة.'
                    : 'Accessible UX, snappy performance, smooth micro-interactions.'}
                </p>
              </div>
              <p className="font-mono text-xs text-[#f36b60] mt-6 tracking-wider">
                {isAr ? 'سهولة الوصول / إتقان الواجهات' : 'A11Y / PERFORMANCE'}
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 05 Selected work                                          */}
        {/* ========================================================= */}
        <section
          className={`w-full px-6 sm:px-10 lg:px-14 py-16 lg:py-20 border-t ${
            isDark ? 'border-[#34343b]' : 'border-[#e5e5e5]'
          }`}
          data-node-id="20:778"
          data-name="05 Selected work"
        >
          <div className="flex items-center justify-between mb-8 sm:mb-12">
            <p
              className={`${
                isAr ? 'font-cairo' : 'font-mono'
              } text-[14px] sm:text-[15px] text-[#f36b60] uppercase tracking-wider`}
              data-node-id="20:780"
            >
              {isAr ? '03 / أعمال مختارة' : '03 / SELECTED WORK'}
            </p>

            <button
              onClick={() => navigate('/projects')}
              className="flex items-center gap-1.5 text-sm sm:text-base font-semibold hover:text-[#f36b60] transition-colors cursor-pointer group"
              data-node-id="20:781"
            >
              <span>{isAr ? 'كل المشاريع' : 'ALL PROJECTS'}</span>
              <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                {isAr ? '↖' : '↗'}
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => navigate(`/case-study/${proj.id}`)}
                className={`group cursor-pointer rounded-2xl overflow-hidden border transition-all duration-300 hover:shadow-2xl ${
                  isDark
                    ? 'bg-[#141418] border-[#34343b] hover:border-[#f36b60]/60'
                    : 'bg-[#ffffff] border-[#e5e5e5] hover:border-[#f36b60]/60'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/40">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded bg-black/80 backdrop-blur-md border border-white/20 font-mono text-xs text-[#f36b60] font-bold">
                    {proj.num}
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3
                        className={`${
                          isAr ? 'font-cairo font-bold' : 'font-sans font-bold'
                        } text-2xl group-hover:text-[#f36b60] transition-colors`}
                      >
                        {proj.title}
                      </h3>
                      <span className="text-xl text-[#f36b60] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                        {isAr ? '↖' : '↗'}
                      </span>
                    </div>

                    <p
                      className={`text-sm sm:text-base leading-relaxed mb-4 ${
                        isDark ? 'text-[#b1b1ac]' : 'text-[#595963]'
                      }`}
                    >
                      {isAr ? proj.desc : proj.descEn}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-current/10">
                    {proj.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-white/5 border border-current/15 opacity-80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 06 Site footer */}
      <SiteFooter theme={theme} language={language} />
    </motion.div>
  );
};
