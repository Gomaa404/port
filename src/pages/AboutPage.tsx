import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { SiteFooter } from '../SiteFooter';
import { PERSONAL_INFO, EXPERIENCES } from '../portfolioData';

interface AboutPageProps {
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
}

const SERVICES = [
  {
    num: '01',
    titleAr: 'الهوية البصرية وتصميم الأنظمة',
    titleEn: 'Visual Systems & Design Systems',
    descAr: 'تصميم أنظمة متناسقة تترجم هوية العلامة التجارية إلى تجربة رقمية.',
    descEn: 'Design systems translating brand identity into unified digital experiences.',
  },
  {
    num: '02',
    titleAr: 'التوجيه الإبداعي ومعمارية الواجهات',
    titleEn: 'Creative Direction & Architecture',
    descAr: 'تخطيط وتنسيق معمارية واجهات المستخدم لضمان قابلية التوسع والصيانة.',
    descEn: 'Structuring front-end architecture for scalability and seamless maintenance.',
  },
  {
    num: '03',
    titleAr: 'تصميم تجربة المستخدم والواجهات المتجاوبة',
    titleEn: 'UX/UI & Responsive Design',
    descAr: 'واجهات مستخدم سهلة الاستخدام، متوافقة ومصقولة لكافة الشاشات.',
    descEn: 'Intuitive user experiences, accessible and tailored for all screen sizes.',
  },
  {
    num: '04',
    titleAr: 'تطوير المواقع المتقدمة (React / Next.js)',
    titleEn: 'Web Development (React / Next.js)',
    descAr: 'بناء تطبيقات ويب سريعة وحديثة باستخدام أحدث ميزات Next.js و TypeScript.',
    descEn: 'Building high-performance modern web apps with Next.js and TypeScript.',
  },
  {
    num: '05',
    titleAr: 'الحركات التفاعلية وتحسين الأداء',
    titleEn: 'Micro-interactions & Performance',
    descAr: 'تحسين سرعة التحميل، مع حركات وتفاعلات ناعمة تضفي حياة على الواجهة.',
    descEn: 'Optimizing load times with smooth micro-interactions that elevate the experience.',
  },
  {
    num: '06',
    titleAr: 'التكامل مع واجهات برمجة التطبيقات (APIs)',
    titleEn: 'API Integration & Cloud Services',
    descAr: 'ربط سلس مع مختلف الـ REST APIs وخدمات المصادقة وقواعد البيانات.',
    descEn: 'Seamless integration with RESTful APIs, auth services, and cloud databases.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({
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
      data-node-id="20:269"
      data-name="02 · About · ar · night · /about"
    >
      {/* Main content without bulky navbar */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto">
        {/* ========================================================= */}
        {/* 02 Hero                                                   */}
        {/* ========================================================= */}
        <section
          className="relative w-full px-6 sm:px-10 lg:px-14 pt-24 sm:pt-28 pb-16 lg:pb-20 overflow-hidden"
          data-node-id="20:295"
          data-name="02 Hero"
        >
          <div className="flex items-center justify-between pb-4 mb-8">
            <p
              className={`${
                isAr ? 'font-cairo' : 'font-mono'
              } text-[13px] sm:text-[15px] uppercase tracking-wider text-[#f05246]`}
              data-node-id="20:296"
            >
              {isAr ? '٠٢ / عن المطور' : '02 / ABOUT THE DEVELOPER'}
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
            <div className="relative inline-block">
              <h1
                className={`${
                  isAr ? 'font-cairo font-medium' : 'font-sans font-medium'
                } text-5xl sm:text-7xl lg:text-[69px] leading-[1.15] select-none`}
              >
                <span>{isAr ? 'التصميم' : 'DESIGN'}</span>
                <br />
                <span className="text-[#f36b60]">
                  {isAr ? 'والتطوير' : '& CODE'}
                </span>
              </h1>
              <div className="h-[2.5px] w-1/2 bg-gradient-to-r from-[#f36b60] to-transparent rounded-full mt-2" />
            </div>

            <p
              className={`max-w-[480px] text-lg sm:text-xl lg:text-[19px] leading-relaxed pt-2 ${
                isDark ? 'text-[#b1b1ac]' : 'text-[#595963]'
              }`}
              data-node-id="20:299"
            >
              {isAr
                ? 'مستقل باختياري، متعدد المهارات بطبيعتي. تطوير يهتم بالتفاصيل ويتجاوز المتوقع.'
                : 'Passionate about craft, multi-disciplinary by nature. Delivering frontends that exceed expectations.'}
            </p>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 03 Introduction & Services                                */}
        {/* ========================================================= */}
        <section
          className="w-full px-6 sm:px-10 lg:px-14 py-20 lg:py-28"
          data-node-id="20:300"
          data-name="03 Introduction & services"
        >
          {/* Bio + Portrait Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-16 lg:mb-24">
            <div className="lg:col-span-4">
              <div className="relative aspect-[3/4] max-w-[380px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black/40">
                <img
                  src={PERSONAL_INFO.portrait}
                  alt={PERSONAL_INFO.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-center grayscale contrast-105 hover:grayscale-0 transition-all duration-700"
                />
              </div>

              {/* CV Download Button */}
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={PERSONAL_INFO.cvUrl}
                  download="Abdallah_Mohamedgomaa_CV.pdf"
                  className="h-12 px-6 rounded-lg bg-[#f36b60] hover:bg-[#e0584d] text-[#170d0d] font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                >
                  <Download size={16} />
                  <span>{isAr ? 'تحميل السيرة الذاتية (CV)' : 'DOWNLOAD CV (PDF)'}</span>
                </a>
                <p className="font-mono text-xs text-center opacity-70">
                  {PERSONAL_INFO.education}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6 lg:space-y-8">
              <h2
                className={`${
                  isAr ? 'font-cairo font-medium' : 'font-sans font-medium'
                } text-2xl sm:text-3xl lg:text-[36px] leading-snug`}
                data-node-id="20:302"
              >
                {isAr
                  ? 'استوديو AG هو هويتي المهنية — أطوّر وأصمّم تجارب رقمية متكاملة وسلسة.'
                  : 'AG is my digital presence — crafting resilient, memorable experiences for modern web.'}
              </h2>

              <p
                className={`text-base sm:text-lg lg:text-[19px] leading-relaxed ${
                  isDark ? 'text-[#b1b1ac]' : 'text-[#595963]'
                }`}
                data-node-id="20:303"
              >
                {PERSONAL_INFO.bio}
              </p>

              <p
                className={`text-base sm:text-lg lg:text-[19px] leading-relaxed ${
                  isDark ? 'text-[#b1b1ac]' : 'text-[#595963]'
                }`}
              >
                {PERSONAL_INFO.bioSub}
              </p>
            </div>
          </div>

          {/* Studio Statement Banner */}
          <div
            className={`w-full p-8 sm:p-12 lg:p-14 rounded-2xl mb-16 lg:mb-24 border shadow-xl ${
              isDark
                ? 'bg-[#21182c] border-[#392b4a] text-[#d1b8e6]'
                : 'bg-[#ede5f7] border-[#d8c7ed] text-[#422c5e]'
            }`}
            data-node-id="20:304"
            data-name="Studio statement"
          >
            <p
              className={`${
                isAr ? 'font-cairo' : 'font-mono'
              } text-[13px] sm:text-[15px] uppercase tracking-wider mb-6 opacity-80`}
              data-node-id="20:305"
            >
              AG / {isAr ? 'فلسفة العمل' : 'PHILOSOPHY'}
            </p>

            <div
              className={`${
                isAr ? 'font-cairo font-medium' : 'font-sans font-bold'
              } text-4xl sm:text-6xl lg:text-[61px] leading-[1.2] select-none`}
            >
              <p className={isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'}>
                {isAr ? 'من أفكار' : 'FROM CONCEPTS'}
              </p>
              <p className="text-[#f36b60]">
                {isAr ? 'إلى تجارب حية.' : 'TO REAL EXPERIENCES.'}
              </p>
            </div>
          </div>

          {/* Services List Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
            <div className="lg:col-span-4">
              <p
                className={`${
                  isAr ? 'font-cairo' : 'font-mono'
                } text-[14px] sm:text-[15px] text-[#f36b60] uppercase tracking-wider mb-2`}
                data-node-id="20:308"
              >
                {isAr ? 'ما أقدّمه' : 'WHAT I OFFER'}
              </p>
              <h3
                className={`${
                  isAr ? 'font-cairo font-medium' : 'font-sans font-medium'
                } text-2xl sm:text-3xl lg:text-[26px] leading-snug`}
                data-node-id="20:309"
              >
                {isAr
                  ? 'رؤية واحدة. وطرق عديدة لتحقيقها.'
                  : 'One unified vision. Precise ways to achieve it.'}
              </h3>
            </div>

            <div className="lg:col-span-8">
              {SERVICES.map((srv) => (
                <div
                  key={srv.num}
                  className="py-4 flex items-center justify-between gap-4 transition-colors hover:text-[#f36b60] group"
                >
                  <div className="flex items-center gap-6 sm:gap-10">
                    <span className="font-mono text-sm sm:text-base text-[#f36b60] font-bold">
                      {isAr ? '٠' + srv.num : srv.num}
                    </span>
                    <div>
                      <h4
                        className={`${
                          isAr ? 'font-cairo font-medium' : 'font-sans font-medium'
                        } text-lg sm:text-2xl transition-colors`}
                      >
                        {isAr ? srv.titleAr : srv.titleEn}
                      </h4>
                      <p
                        className={`text-xs sm:text-sm mt-1 ${
                          isDark ? 'text-[#b1b1ac]' : 'text-[#62625b]'
                        }`}
                      >
                        {isAr ? srv.descAr : srv.descEn}
                      </p>
                    </div>
                  </div>

                  <span className="text-xl sm:text-2xl text-current transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                    {isAr ? '↖' : '↗'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Work Experiences Section */}
          <div className="pt-16">
            <div className="relative inline-block mb-8">
              <h3
                className={`${
                  isAr ? 'font-cairo font-bold' : 'font-sans font-bold'
                } text-2xl sm:text-3xl`}
              >
                {isAr ? 'الخبرات العملية' : 'Work Experience'}
              </h3>
              <div className="h-[2px] w-1/2 bg-gradient-to-r from-[#f36b60] to-transparent rounded-full mt-1" />
            </div>

            <div className="space-y-6">
              {EXPERIENCES.map((exp, idx) => (
                <div
                  key={idx}
                  className={`p-6 sm:p-8 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    isDark
                      ? 'bg-[#141418]'
                      : 'bg-[#ffffff]'
                  }`}
                >
                  <div>
                    <h4
                      className={`${
                        isAr ? 'font-cairo font-bold' : 'font-sans font-bold'
                      } text-xl`}
                    >
                      {isAr ? exp.title : exp.titleEn}
                    </h4>
                    <p className="text-sm opacity-80 mt-1">
                      {isAr ? exp.company : exp.companyEn} • {isAr ? exp.period : exp.periodEn}
                    </p>
                    <p className="text-xs sm:text-sm mt-2 opacity-75">
                      {isAr ? exp.desc : exp.descEn}
                    </p>
                  </div>
                  <span className="font-mono text-xs px-3 py-1 rounded-full bg-white/5 border border-current/20 self-start sm:self-center">
                    {isAr ? exp.period : exp.periodEn}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 04 Site footer */}
      <SiteFooter theme={theme} language={language} />
    </motion.div>
  );
};
