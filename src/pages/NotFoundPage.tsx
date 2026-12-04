import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Compass } from 'lucide-react';
import { Magnetic, SpotlightCard } from '../motionUtils';
import { Squares, ShinyText } from '../reactbits';
import { SiteFooter } from '../SiteFooter';

interface NotFoundPageProps {
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  theme = 'dark',
  language = 'ar',
}) => {
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const navigate = useNavigate();

  const currentPath = window.location.hash || window.location.pathname;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      dir={isAr ? 'rtl' : 'ltr'}
      className={`min-h-screen flex flex-col justify-between transition-colors duration-200 ${
        isDark ? 'bg-black text-[#f1f1ef]' : 'bg-[#FAF4E6] text-[#111111]'
      }`}
    >
      {/* Background Interactive Ambient Grid */}
      <div className="fixed inset-0 pointer-events-none opacity-20 overflow-hidden z-0">
        <Squares
          direction="diagonal"
          speed={0.25}
          borderColor={isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)'}
          hoverFillColor="rgba(240, 82, 70, 0.16)"
          squareSize={48}
        />
      </div>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 sm:px-10 lg:px-16 pt-24 sm:pt-28 pb-16 max-w-4xl mx-auto text-center w-full">
        {/* Eyebrow Status Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#f05246]/30 bg-[#f05246]/10 mb-6">
          <span className="w-2 h-2 rounded-full bg-[#f05246] animate-pulse" />
          <span className="font-mono text-[11px] sm:text-[12px] uppercase tracking-wider text-[#f05246] font-semibold">
            {isAr ? '404 / خطأ • الصفحة غير موجودة' : '404 / ERROR • PAGE NOT FOUND'}
          </span>
        </div>

        {/* Big Pixel Graphic */}
        <h1
          className="font-dot text-[90px] sm:text-[130px] lg:text-[160px] leading-none select-none text-[#f05246] my-2 transition-transform hover:scale-105"
          style={{ textShadow: '0 0 45px rgba(240, 82, 70, 0.35)' }}
        >
          404.
        </h1>

        {/* Heading */}
        <h2
          className={`${
            isAr ? 'font-cairo font-bold' : 'font-sans font-semibold'
          } text-2xl sm:text-3xl lg:text-4xl mb-4 leading-tight ${
            isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
          }`}
        >
          {isAr
            ? 'يبدو أنك وصلت إلى مسار غير معروف أو تم نقله'
            : 'The page you are looking for does not exist'}
        </h2>

        {/* Subtitle Description */}
        <p
          className={`${
            isAr ? 'font-cairo' : 'font-sans'
          } text-[15px] sm:text-[17px] leading-relaxed max-w-xl mb-8 ${
            isDark ? 'text-[#a1a19c]' : 'text-[#595963]'
          }`}
        >
          {isAr
            ? 'المسار الذي حاولت الوصول إليه غير متوفر حالياً في الموقع. يمكنك العودة للصفحة الرئيسية أو استكشاف المشاريع والتجارب الأخرى.'
            : 'The route or experiment you requested could not be found. You can return to the home page or browse production projects.'}
        </p>

        {/* Diagnostic Terminal Card */}
        <div className="w-full max-w-lg mb-10 text-left" dir="ltr">
          <SpotlightCard
            spotlightColor={isDark ? 'rgba(240, 82, 70, 0.15)' : 'rgba(240, 82, 70, 0.1)'}
            className={`p-4 sm:p-5 rounded-none border-0 font-mono text-[11px] sm:text-[12px] leading-relaxed ${
              isDark
                ? 'bg-[#121217] text-[#a1a19c]'
                : 'bg-[#f2e9d6] text-[#44444c]'
            }`}
          >
            <div className="flex items-center gap-1.5 pb-2.5 mb-2.5 border-b border-current/10 text-[10px] text-[#f05246]">
              <span className="w-2 h-2 rounded-full bg-[#f05246]/60 inline-block" />
              <span>TERMINAL DIAGNOSTIC</span>
            </div>
            <p className="mb-1 text-current">
              <span className="text-[#f05246] font-bold">STATUS:</span> 404_NOT_FOUND
            </p>
            <p className="mb-1 text-current overflow-hidden text-ellipsis whitespace-nowrap">
              <span className="text-[#f05246] font-bold">TARGET:</span> {currentPath || '/unknown'}
            </p>
            <p className="mb-0 text-current">
              <span className="text-[#f05246] font-bold">ACTION:</span> REDIRECT_RECOMMENDED
            </p>
          </SpotlightCard>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
          {/* Primary Home Action */}
          <Magnetic strength={0.22}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/')}
              className="group relative rounded-none bg-[#f05246] hover:bg-[#dc4438] text-white font-medium text-[14px] sm:text-[15px] h-[50px] px-7 flex items-center justify-center gap-2.5 border border-transparent active:border-white active:ring-2 active:ring-white shadow-none transition-colors duration-200 cursor-pointer"
            >
              <Home size={16} />
              <span className={isAr ? 'font-cairo font-semibold' : 'font-sans tracking-wide'}>
                <ShinyText
                  text={isAr ? 'العودة للرئيسية' : 'RETURN TO HOME'}
                  speed={3.5}
                  shimmerColor="rgba(255, 255, 255, 0.7)"
                />
              </span>
              <span className="text-[16px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                {isAr ? '↖' : '↗'}
              </span>
            </motion.button>
          </Magnetic>

          {/* Secondary Projects Action */}
          <Magnetic strength={0.22}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/projects')}
              className={`group relative rounded-none border border-transparent text-[14px] sm:text-[15px] h-[50px] px-6 flex items-center justify-center gap-2 shadow-none transition-colors duration-200 cursor-pointer active:border-white active:ring-2 active:ring-white ${
                isDark
                  ? 'bg-[#121217] hover:bg-[#191922] text-[#f1f1ef]'
                  : 'bg-[#f2e9d6] hover:bg-[#ebe0c8] text-[#161619]'
              }`}
            >
              <Compass size={16} className="text-[#f05246]" />
              <span className={isAr ? 'font-cairo' : 'font-sans tracking-wide'}>
                {isAr ? 'استعراض المشاريع' : 'BROWSE PROJECTS'}
              </span>
              <span className="text-[16px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                {isAr ? '↖' : '↗'}
              </span>
            </motion.button>
          </Magnetic>
        </div>

        {/* Quick Route Shortcuts */}
        <div className="pt-6 border-t border-current/10 w-full max-w-md">
          <p
            className={`${
              isAr ? 'font-cairo' : 'font-mono'
            } text-[11px] uppercase tracking-wider mb-3 ${
              isDark ? 'text-[#888884]' : 'text-[#777770]'
            }`}
          >
            {isAr ? 'أو انتقل مباشرة إلى أحد الأقسام:' : 'QUICK NAVIGATION:'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[12px]">
            <button
              onClick={() => navigate('/projects')}
              className={`px-3 py-1 rounded-none border border-transparent active:border-white active:ring-2 active:ring-white hover:text-[#f05246] transition-colors cursor-pointer ${
                isDark ? 'bg-[#121217]' : 'bg-[#f2e9d6]'
              }`}
            >
              {isAr ? '02 / المشاريع' : '02 / PROJECTS'}
            </button>
            <button
              onClick={() => navigate('/updates')}
              className={`px-3 py-1 rounded-none border border-transparent active:border-white active:ring-2 active:ring-white hover:text-[#f05246] transition-colors cursor-pointer ${
                isDark ? 'bg-[#121217]' : 'bg-[#f2e9d6]'
              }`}
            >
              {isAr ? '03 / التحديثات' : '03 / UPDATES'}
            </button>
            <button
              onClick={() => navigate('/contact')}
              className={`px-3 py-1 rounded-none border border-transparent active:border-white active:ring-2 active:ring-white hover:text-[#f05246] transition-colors cursor-pointer ${
                isDark ? 'bg-[#121217]' : 'bg-[#f2e9d6]'
              }`}
            >
              {isAr ? '04 / تواصل معي' : "04 / LET'S TALK"}
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <SiteFooter theme={theme} language={language} />
    </motion.div>
  );
};

export default NotFoundPage;
