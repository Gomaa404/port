import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertTriangle, RotateCcw, Home, Terminal, ChevronDown, ChevronUp } from 'lucide-react';
import { Magnetic, SpotlightCard } from '../motionUtils';
import { Squares } from '../reactbits';
import { SiteFooter } from '../SiteFooter';

export interface ErrorPageProps {
  error?: Error | null;
  resetErrorBoundary?: () => void;
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
}

export const ErrorPage: React.FC<ErrorPageProps> = ({
  error,
  resetErrorBoundary,
  theme = 'dark',
  language = 'ar',
}) => {
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const navigate = useNavigate();
  const [showStack, setShowStack] = useState(false);

  const handleRetry = () => {
    if (resetErrorBoundary) {
      resetErrorBoundary();
    } else {
      window.location.reload();
    }
  };

  const handleReturnHome = () => {
    if (resetErrorBoundary) {
      resetErrorBoundary();
    }
    navigate('/');
  };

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
          hoverFillColor="rgba(240, 82, 70, 0.2)"
          squareSize={48}
        />
      </div>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 sm:px-10 lg:px-16 pt-24 sm:pt-28 pb-16 max-w-4xl mx-auto text-center w-full">
        {/* Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#f05246]/40 bg-[#f05246]/10 mb-6">
          <AlertTriangle size={14} className="text-[#f05246] animate-pulse" />
          <span className="font-mono text-[11px] sm:text-[12px] uppercase tracking-wider text-[#f05246] font-semibold">
            {isAr ? '500 / خطأ برمجي غير متوقع' : '500 / RUNTIME SYSTEM EXCEPTION'}
          </span>
        </div>

        {/* Big Pixel Graphic */}
        <h1
          className="font-dot text-[90px] sm:text-[130px] lg:text-[160px] leading-none select-none text-[#f05246] my-2"
          style={{ textShadow: '0 0 50px rgba(240, 82, 70, 0.45)' }}
        >
          500.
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
            ? 'حدث خطأ تقني غير متوقع أثناء تشغيل هذا الجزء'
            : 'An unexpected application error has occurred'}
        </h2>

        {/* Description */}
        <p
          className={`${
            isAr ? 'font-cairo' : 'font-sans'
          } text-[15px] sm:text-[17px] leading-relaxed max-w-xl mb-8 ${
            isDark ? 'text-[#a1a19c]' : 'text-[#595963]'
          }`}
        >
          {isAr
            ? 'تعذر على المتصفح إكمال العملية المطلوبة. تم تسجيل الخطأ داخلياً، ويمكنك إعادة المحاولة فوراً أو الرجوع للصفحة الرئيسية.'
            : 'The application encountered an unexpected runtime exception. You can attempt to retry the current action or navigate safely back to the home view.'}
        </p>

        {/* Diagnostic Code Box */}
        <div className="w-full max-w-xl mb-10 text-left" dir="ltr">
          <SpotlightCard
            spotlightColor={isDark ? 'rgba(240, 82, 70, 0.18)' : 'rgba(240, 82, 70, 0.12)'}
            className={`p-4 sm:p-5 rounded-none border-0 font-mono text-[11px] sm:text-[12px] leading-relaxed ${
              isDark
                ? 'bg-[#121217] text-[#a1a19c]'
                : 'bg-[#f2e9d6] text-[#44444c]'
            }`}
          >
            <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-current/10 text-[10px] text-[#f05246]">
              <div className="flex items-center gap-1.5">
                <Terminal size={13} />
                <span>EXCEPTION_DIAGNOSTIC_LOG</span>
              </div>
              <span className="opacity-70">ENV: PRODUCTION</span>
            </div>

            <p className="mb-2 text-current font-bold text-[#f05246]">
              {error?.name || 'Error'}: {error?.message || 'Unknown runtime error occurred.'}
            </p>

            {error?.stack && (
              <div>
                <button
                  onClick={() => setShowStack(!showStack)}
                  className="flex items-center gap-1 text-[11px] text-[#888884] hover:text-[#f05246] transition-colors mt-2 cursor-pointer font-mono"
                >
                  <span>{showStack ? 'Hide Stack Trace' : 'View Stack Trace'}</span>
                  {showStack ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                </button>

                {showStack && (
                  <pre className="mt-3 p-3 rounded bg-black/60 border border-white/5 overflow-x-auto text-[10px] text-red-300 max-h-48 whitespace-pre-wrap font-mono">
                    {error.stack}
                  </pre>
                )}
              </div>
            )}
          </SpotlightCard>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {/* Retry Button */}
          <Magnetic strength={0.22}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleRetry}
              className="group relative rounded-none bg-[#f05246] hover:bg-[#dc4438] text-white font-medium text-[14px] sm:text-[15px] h-[50px] px-7 flex items-center justify-center gap-2.5 border border-transparent active:border-white active:ring-2 active:ring-white shadow-none transition-colors duration-200 cursor-pointer"
            >
              <RotateCcw size={16} />
              <span className={isAr ? 'font-cairo font-semibold' : 'font-sans tracking-wide'}>
                {isAr ? 'إعادة المحاولة' : 'TRY AGAIN'}
              </span>
            </motion.button>
          </Magnetic>

          {/* Return Home Button */}
          <Magnetic strength={0.22}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleReturnHome}
              className={`group relative rounded-none border border-transparent text-[14px] sm:text-[15px] h-[50px] px-6 flex items-center justify-center gap-2 shadow-none transition-colors duration-200 cursor-pointer active:border-white active:ring-2 active:ring-white ${
                isDark
                  ? 'bg-[#121217] hover:bg-[#191922] text-[#f1f1ef]'
                  : 'bg-[#f2e9d6] hover:bg-[#ebe0c8] text-[#161619]'
              }`}
            >
              <Home size={16} className="text-[#f05246]" />
              <span className={isAr ? 'font-cairo' : 'font-sans tracking-wide'}>
                {isAr ? 'العودة للرئيسية' : 'RETURN HOME'}
              </span>
              <span className="text-[16px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                {isAr ? '↖' : '↗'}
              </span>
            </motion.button>
          </Magnetic>
        </div>
      </main>

      {/* Footer */}
      <SiteFooter theme={theme} language={language} />
    </motion.div>
  );
};

export default ErrorPage;
