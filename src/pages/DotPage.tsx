import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SiteFooter } from '../SiteFooter';

interface DotPageProps {
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
}

interface Experiment {
  id: string;
  num: string;
  titleAr: string;
  titleEn: string;
  categoryAr: string;
  categoryEn: string;
  previewBg: string;
  textColor: string;
  content: React.ReactNode;
}

const EXPERIMENTS: Experiment[] = [
  {
    id: 'exp-1',
    num: '001',
    titleAr: 'الخط مساحة للّعب',
    titleEn: 'Type is a Playground',
    categoryAr: '001 / دراسة خطية',
    categoryEn: '001 / TYPE STUDY',
    previewBg: 'bg-[#cbc6d3]',
    textColor: 'text-[#29232f]',
    content: (
      <div className="flex flex-col justify-between h-full p-6">
        <p className="font-mono text-xs opacity-80">D.O.T / 001</p>
        <span className="font-sans font-bold text-7xl sm:text-8xl tracking-tighter my-auto">
          Tt
        </span>
        <p className="font-mono text-xs opacity-75">TYPE IS A PLAYGROUND.</p>
      </div>
    ),
  },
  {
    id: 'exp-2',
    num: '002',
    titleAr: 'بين وحدات البكسل',
    titleEn: 'Between the Pixels',
    categoryAr: '002 / دراسة بكسل',
    categoryEn: '002 / PIXEL STUDY',
    previewBg: 'bg-[#1d1726]',
    textColor: 'text-[#bfa1dc]',
    content: (
      <div className="flex flex-col justify-between h-full p-6">
        <p className="font-mono text-xs opacity-80">D.O.T / 002</p>
        <div className="font-dot text-4xl sm:text-5xl leading-tight my-auto">
          <p>X O X O</p>
          <p>O X O X</p>
          <p>X O X O</p>
        </div>
        <p className="font-mono text-xs opacity-75">BETWEEN THE PIXELS</p>
      </div>
    ),
  },
  {
    id: 'exp-3',
    num: '003',
    titleAr: 'دائمًا قيد التطوير',
    titleEn: 'Always in Progress',
    categoryAr: '003 / دراسة ملصق',
    categoryEn: '003 / POSTER STUDY',
    previewBg: 'bg-[#8d3c34]',
    textColor: 'text-[#f2cfc1]',
    content: (
      <div className="flex flex-col justify-between h-full p-6">
        <p className="font-mono text-xs opacity-80">D.O.T / 003</p>
        <div className="font-dot text-4xl sm:text-5xl leading-tight my-auto">
          <p>WORK</p>
          <p>IN</p>
          <p>PROGRESS</p>
        </div>
        <p className="font-mono text-xs opacity-75">NOT FINISHED. NEVER STILL.</p>
      </div>
    ),
  },
  {
    id: 'exp-4',
    num: '004',
    titleAr: 'فوضى منظّمة',
    titleEn: 'Ordered Disorder',
    categoryAr: '004 / دراسة شبكة',
    categoryEn: '004 / GRID STUDY',
    previewBg: 'bg-[#181818]',
    textColor: 'text-[#ccccca]',
    content: (
      <div className="flex flex-col justify-between h-full p-6 font-mono">
        <p className="text-xs opacity-80">D.O.T / 004</p>
        <div className="text-2xl sm:text-3xl leading-snug my-auto space-y-1">
          <p>01  02  03</p>
          <p className="translate-x-2">04  05  06</p>
          <p className="translate-x-4">07  08  09</p>
          <p className="translate-x-6">10  11  12</p>
        </div>
        <p className="text-xs opacity-75">ORDERED / DISORDER</p>
      </div>
    ),
  },
  {
    id: 'exp-5',
    num: '005',
    titleAr: 'أقل، لكن أكثر حضورًا',
    titleEn: 'Less, but Louder',
    categoryAr: '005 / دراسة تحريرية',
    categoryEn: '005 / EDITORIAL STUDY',
    previewBg: 'bg-[#d6d5cd]',
    textColor: 'text-[#1a1a19]',
    content: (
      <div className="flex flex-col justify-between h-full p-6">
        <p className="font-mono text-xs opacity-80">D.O.T / 005</p>
        <div className="my-auto">
          <p className="font-sans font-black text-5xl sm:text-6xl tracking-tighter">
            LESS.
          </p>
          <p className="font-dot text-3xl sm:text-4xl text-[#8d3c34]">
            BUT LOUDER.
          </p>
        </div>
        <p className="font-mono text-xs opacity-75">BOLD EDITORIAL SYSTEM</p>
      </div>
    ),
  },
  {
    id: 'exp-6',
    num: '006',
    titleAr: 'احتمالات بلا حدود',
    titleEn: 'Endless Possibilities',
    categoryAr: '006 / استكشاف الخطوط',
    categoryEn: '006 / TYPE EXPLORATION',
    previewBg: 'bg-[#2c2934]',
    textColor: 'text-[#d2bdea]',
    content: (
      <div className="flex flex-col justify-between h-full p-6">
        <p className="font-mono text-xs opacity-80">D.O.T / 006</p>
        <div className="font-dot text-5xl sm:text-6xl leading-tight my-auto">
          <p>AG</p>
          <p className="opacity-70">AG</p>
          <p className="opacity-40">AG</p>
        </div>
        <p className="font-mono text-xs opacity-75">REPEAT / REFRAME / REIMAGINE</p>
      </div>
    ),
  },
];

export const DotPage: React.FC<DotPageProps> = ({
  theme = 'dark',
  language = 'ar',
}) => {
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const navigate = useNavigate();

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
      data-node-id="20:528"
      data-name="07 · Experiments · ar · night · /dot"
    >
      {/* Main content without bulky navbar */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto">
        {/* ========================================================= */}
        {/* 02 Hero                                                   */}
        {/* ========================================================= */}
        <section
          className="relative w-full px-6 sm:px-10 lg:px-14 pt-24 sm:pt-28 pb-16 lg:pb-20 overflow-hidden"
          data-node-id="20:554"
          data-name="02 Hero"
        >
          <div className="flex items-center justify-between pb-2 mb-6">
            <p
              className={`${
                isAr ? 'font-cairo' : 'font-mono'
              } text-[13px] sm:text-[15px] uppercase tracking-wider text-[#f05246]`}
              data-node-id="20:555"
            >
              {isAr ? '٠٧ / التجارب' : '07 / EXPERIMENTS'}
            </p>

            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-current/20 hover:border-[#f05246] hover:text-[#f05246] transition-colors cursor-pointer text-xs sm:text-sm font-mono"
            >
              <span>{isAr ? 'الرئيسية' : 'Back Home'}</span>
              <span>{isAr ? '↖' : '↗'}</span>
            </button>
          </div>

          <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-14">
            <h1
              className={`${
                isAr ? 'font-cairo font-medium' : 'font-sans font-medium'
              } text-5xl sm:text-7xl lg:text-[69px] leading-[1.15] select-none`}
            >
              <span>{isAr ? 'فكّر. اصنع.' : 'THINK. BUILD.'}</span>
              <br />
              <span className="text-[#f36b60] relative inline-block">
                {isAr ? 'وجرّب مجددًا.' : 'EXPERIMENT.'}
                <span className="block h-[2.5px] w-24 bg-gradient-to-r from-[#f05246] to-transparent rounded-full mt-2" />
              </span>
            </h1>

            <p
              className={`max-w-[480px] text-lg sm:text-xl lg:text-[19px] leading-relaxed pt-2 ${
                isDark ? 'text-[#b1b1ac]' : 'text-[#595963]'
              }`}
              data-node-id="20:558"
            >
              {isAr
                ? 'مساحة للتجارب والأفكار التي تتشكّل، وأعمال نصنعها بدافع الفضول والاكتشاف.'
                : 'A laboratory for creative ideas, exploratory layouts, and experiments driven by curiosity.'}
            </p>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 03 Experiment Grid                                        */}
        {/* ========================================================= */}
        <section
          className="w-full px-6 sm:px-10 lg:px-14 py-14 lg:py-20"
          data-node-id="20:559"
          data-name="03 Experiment grid"
        >
          <div className="flex items-center justify-between pb-8 text-sm font-mono">
            <span className="text-[#f36b60] font-bold">
              {isAr ? 'فهرس التجارب [٠٦]' : 'EXPERIMENTS INDEX [06]'}
            </span>
            <span className="opacity-70">
              {isAr ? 'خطوط / أشكال / تجارب رقمية' : 'TYPOGRAPHY / SHADERS / MOTION'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-6">
            {EXPERIMENTS.map((exp) => (
              <div
                key={exp.id}
                className={`group rounded-2xl overflow-hidden border flex flex-col justify-between transition-all duration-300 hover:shadow-2xl cursor-pointer ${
                  isDark
                    ? 'bg-[#141418] border-white/5 hover:border-[#f36b60]/50'
                    : 'bg-[#ffffff] border-black/5 hover:border-[#f36b60]/50'
                }`}
              >
                {/* Canvas Box */}
                <div
                  className={`h-[280px] w-full rounded-t-xl overflow-hidden ${exp.previewBg} ${exp.textColor} transition-transform duration-500 group-hover:scale-[1.02]`}
                >
                  {exp.content}
                </div>

                {/* Details */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3
                      className={`${
                        isAr ? 'font-cairo font-bold' : 'font-sans font-bold'
                      } text-xl group-hover:text-[#f36b60] transition-colors`}
                    >
                      {isAr ? exp.titleAr : exp.titleEn}
                    </h3>
                    <span className="text-xl text-[#f36b60] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                      {isAr ? '↖' : '↗'}
                    </span>
                  </div>

                  <p
                    className={`font-mono text-xs ${
                      isDark ? 'text-[#b1b1ac]' : 'text-[#62625b]'
                    }`}
                  >
                    {isAr ? exp.categoryAr : exp.categoryEn}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center text-sm font-mono opacity-70">
            {isAr
              ? 'أرشيف متجدد — هناك دائمًا زاوية أخرى للرؤية.'
              : 'An evolving archive — always exploring from another perspective.'}
          </div>
        </section>
      </main>

      {/* 04 Site footer */}
      <SiteFooter theme={theme} language={language} />
    </motion.div>
  );
};
