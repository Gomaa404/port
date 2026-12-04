import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RotateCcw, Home, Sparkles } from 'lucide-react';
import { LoadingScreen } from '../components/LoadingScreen';
import { Magnetic } from '../motionUtils';
import { SiteFooter } from '../SiteFooter';

interface LoadingPageProps {
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
}

export const LoadingPage: React.FC<LoadingPageProps> = ({
  theme = 'dark',
  language = 'ar',
}) => {
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const navigate = useNavigate();
  const [key, setKey] = useState(0);
  const [_isFinished, setIsFinished] = useState(false);

  const handleRestart = () => {
    setIsFinished(false);
    setKey((prev) => prev + 1);
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className={`min-h-screen flex flex-col justify-between transition-colors duration-200 ${
        isDark ? 'bg-black text-[#f1f1ef]' : 'bg-[#FAF4E6] text-[#111111]'
      }`}
    >
      <main className="flex-1 flex flex-col items-center justify-center px-6 pt-24 sm:pt-28 pb-16 max-w-4xl mx-auto w-full text-center">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#f05246]/30 bg-[#f05246]/10 mb-6">
          <Sparkles size={14} className="text-[#f05246]" />
          <span className="font-mono text-[11px] sm:text-[12px] uppercase tracking-wider text-[#f05246] font-semibold">
            {isAr ? 'شاشة التحميل التفاعلية • SYSTEM LOADER' : 'SYSTEM LOADER • INTERACTIVE PREVIEW'}
          </span>
        </div>

        <h1
          className={`${
            isAr ? 'font-cairo font-bold' : 'font-sans font-semibold'
          } text-2xl sm:text-4xl mb-4 leading-tight ${
            isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
          }`}
        >
          {isAr ? 'معاينة تجربة التحميل بنفس هوية الـ UI' : 'Loading State with Seamless Brand Identity'}
        </h1>

        <p
          className={`${
            isAr ? 'font-cairo' : 'font-sans'
          } text-[15px] sm:text-[16px] leading-relaxed max-w-lg mb-8 ${
            isDark ? 'text-[#a1a19c]' : 'text-[#595963]'
          }`}
        >
          {isAr
            ? 'شاشة تحميل مصممة خصيصاً لتتوافق مع نظام التصميم البصري: الخط النقطي، عداد النسبة المئوية، ومسار التقدم المتوهج.'
            : 'Custom cyber loading sequence engineered to match the design system with real-time percentage interpolation and pulsating pixel mark.'}
        </p>

        {/* Contained Loader Frame */}
        <div className="w-full max-w-md rounded-none overflow-hidden border-0 mb-8 relative">
          <LoadingScreen
            key={key}
            theme={theme}
            language={language}
            fullscreen={false}
            durationMs={2200}
            onComplete={() => {}}
          />
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Magnetic strength={0.22}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleRestart}
              className="group relative rounded-none bg-[#f05246] hover:bg-[#dc4438] text-white font-medium text-[14px] sm:text-[15px] h-[48px] px-6 flex items-center justify-center gap-2 border border-transparent active:border-white active:ring-2 active:ring-white shadow-none transition-colors duration-200 cursor-pointer"
            >
              <RotateCcw size={15} />
              <span className={isAr ? 'font-cairo font-semibold' : 'font-sans tracking-wide'}>
                {isAr ? 'إعادة تشغيل التحميل' : 'REPLAY LOADER'}
              </span>
            </motion.button>
          </Magnetic>

          <Magnetic strength={0.22}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/')}
              className={`group relative rounded-none border border-transparent text-[14px] sm:text-[15px] h-[48px] px-6 flex items-center justify-center gap-2 shadow-none transition-colors duration-200 cursor-pointer active:border-white active:ring-2 active:ring-white ${
                isDark
                  ? 'bg-[#121217] hover:bg-[#191922] text-[#f1f1ef]'
                  : 'bg-[#f2e9d6] hover:bg-[#ebe0c8] text-[#161619]'
              }`}
            >
              <Home size={15} className="text-[#f05246]" />
              <span className={isAr ? 'font-cairo' : 'font-sans tracking-wide'}>
                {isAr ? 'العودة للرئيسية' : 'RETURN HOME'}
              </span>
              <span className="text-[15px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                {isAr ? '↖' : '↗'}
              </span>
            </motion.button>
          </Magnetic>
        </div>
      </main>

      <SiteFooter theme={theme} language={language} />
    </div>
  );
};

export default LoadingPage;
