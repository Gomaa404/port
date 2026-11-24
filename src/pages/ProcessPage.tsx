import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SiteFooter } from '../SiteFooter';

interface ProcessPageProps {
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
}

const PROCESS_STEPS = [
  {
    num: '01',
    titleAr: 'الاكتشاف',
    titleEn: 'Discovery',
    leadAr: 'نبدأ بالأسئلة الصحيحة.',
    leadEn: 'Asking the right questions first.',
    descAr: 'نفهم متطلبات المشروع وجمهوره المستهدف، ونحدّد معًا كيف تبدو النتيجة الناجحة بدقة.',
    descEn: 'Understanding project scopes, user audience, and defining concrete success criteria.',
    tagsAr: 'المتطلبات / البحث / التوافق',
    tagsEn: 'REQUIREMENTS / RESEARCH / ALIGNMENT',
  },
  {
    num: '02',
    titleAr: 'التحديد',
    titleEn: 'Definition',
    leadAr: 'نحدّد ما يصنع الفارق.',
    leadEn: 'Defining what creates real value.',
    descAr: 'نحوّل الأفكار المتفرقة إلى مسار واضح، عبر تحديد التوجّه والرؤية البرمجية والمعمارية المشتركة.',
    descEn: 'Turning disparate ideas into a clear roadmap with sound technical architecture.',
    tagsAr: 'الاستراتيجية / التوجّه / الفكرة',
    tagsEn: 'STRATEGY / DIRECTION / SCOPE',
  },
  {
    num: '03',
    titleAr: 'التطوير والتنفيذ',
    titleEn: 'Development',
    leadAr: 'كل تفصيلة لها دور.',
    leadEn: 'Every single detail matters.',
    descAr: 'من النماذج الأولية إلى النظام المتكامل، تتطور الواجهات عبر كود نظيف وتجارب تفاعلية ومراجعات مستمرة.',
    descEn: 'From initial prototype to full implementation with clean code and continuous reviews.',
    tagsAr: 'الواجهات / المكونات / الأداء',
    tagsEn: 'INTERFACES / COMPONENTS / PERFORMANCE',
  },
  {
    num: '04',
    titleAr: 'التسليم والإطلاق',
    titleEn: 'Delivery',
    leadAr: 'جاهز للاستخدام الحقيقي.',
    leadEn: 'Ready for real-world production.',
    descAr: 'نجمع التطوير والتفاصيل النهائية والاختبارات الدقيقة، لتحصل على نظام متكامل وسريع يمكن الاعتماد عليه.',
    descEn: 'Rigorous testing, optimization, and seamless handoff of scalable production systems.',
    tagsAr: 'الاختبار / التحسين / الإطلاق',
    tagsEn: 'TESTING / OPTIMIZATION / DEPLOY',
  },
];

export const ProcessPage: React.FC<ProcessPageProps> = ({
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
      data-node-id="20:346"
      data-name="03 · Process · ar · night · /process"
    >
      {/* Main content without bulky navbar */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto">
        {/* ========================================================= */}
        {/* 02 Hero                                                   */}
        {/* ========================================================= */}
        <section
          className="relative w-full px-6 sm:px-10 lg:px-14 pt-24 sm:pt-28 pb-16 lg:pb-20 overflow-hidden"
          data-node-id="20:372"
          data-name="02 Hero"
        >
          <div className="flex items-center justify-between pb-2 mb-6">
            <p
              className={`${
                isAr ? 'font-cairo' : 'font-mono'
              } text-[13px] sm:text-[15px] uppercase tracking-wider text-[#f05246]`}
              data-node-id="20:373"
            >
              {isAr ? '٠٣ / خطوات العمل' : '03 / HOW I WORK'}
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
              <span>{isAr ? 'عمل متقن.' : 'SOLID CRAFT.'}</span>
              <br />
              <span className="text-[#f36b60] relative inline-block">
                {isAr ? 'بخطوات واضحة.' : 'CLEAR STEPS.'}
                <span className="block h-[2.5px] w-24 bg-gradient-to-r from-[#f05246] to-transparent rounded-full mt-2" />
              </span>
            </h1>

            <p
              className={`max-w-[480px] text-lg sm:text-xl lg:text-[19px] leading-relaxed pt-2 ${
                isDark ? 'text-[#b1b1ac]' : 'text-[#595963]'
              }`}
              data-node-id="20:376"
            >
              {isAr
                ? 'خطوات واضحة وحوار مفتوح، من طرح الأسئلة المناسبة إلى بناء الحل الصحيح.'
                : 'Clear stages and transparent communication, from asking the right questions to shipping reliable results.'}
            </p>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 03 Process Steps                                          */}
        {/* ========================================================= */}
        <section
          className="w-full px-6 sm:px-10 lg:px-14 py-16 lg:py-20 space-y-12 lg:space-y-16"
          data-node-id="20:377"
          data-name="03 Process steps"
        >
          {PROCESS_STEPS.map((step) => {
            const arNums: Record<string, string> = { '01': '٠١', '02': '٠٢', '03': '٠٣', '04': '٠٤' };
            const displayNum = isAr ? (arNums[step.num] || step.num) : step.num;
            return (
              <div
                key={step.num}
                className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
              >
                {/* Number */}
                <div className="lg:col-span-2">
                  <span className="font-dot text-4xl sm:text-5xl text-[#f36b60]">
                    {displayNum}
                  </span>
                </div>

                {/* Step Title */}
                <div className="lg:col-span-3">
                  <h3
                    className={`${
                      isAr ? 'font-cairo font-medium' : 'font-sans font-medium'
                    } text-3xl sm:text-4xl text-current`}
                  >
                    {isAr ? step.titleAr : step.titleEn}
                  </h3>
                </div>

                {/* Details */}
                <div className="lg:col-span-7 space-y-3">
                  <h4
                    className={`${
                      isAr ? 'font-cairo font-medium' : 'font-sans font-medium'
                    } text-xl sm:text-2xl`}
                  >
                    {isAr ? step.leadAr : step.leadEn}
                  </h4>

                  <p
                    className={`text-base sm:text-lg leading-relaxed ${
                      isDark ? 'text-[#b1b1ac]' : 'text-[#595963]'
                    }`}
                  >
                    {isAr ? step.descAr : step.descEn}
                  </p>

                  <p className="font-mono text-xs text-[#f36b60] pt-2 tracking-wider">
                    {isAr ? step.tagsAr : step.tagsEn}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Collaboration Note Card */}
          <div
            className={`w-full p-8 sm:p-10 rounded-2xl border mt-12 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 ${
              isDark
                ? 'bg-[#141418] border-white/5'
                : 'bg-[#ffffff] border-black/5'
            }`}
            data-node-id="20:402"
            data-name="Collaboration note"
          >
            <div>
              <h4
                className={`${
                  isAr ? 'font-cairo font-medium' : 'font-sans font-medium'
                } text-2xl sm:text-3xl mb-2`}
                data-node-id="20:403"
              >
                {isAr ? 'كل خطوة واضحة.' : 'Every step is clear.'}
              </h4>
              <p
                className={`text-base sm:text-lg max-w-[700px] leading-relaxed ${
                  isDark ? 'text-[#b1b1ac]' : 'text-[#595963]'
                }`}
                data-node-id="20:404"
              >
                {isAr
                  ? 'أنت جزء من الرحلة: مراحل واضحة، وملاحظات صريحة، وتعاون مباشر من اليوم الأول.'
                  : 'You are an active partner: defined milestones, honest communication, and close collaboration from day one.'}
              </p>
            </div>

            <button
              onClick={() => navigate('/contact')}
              className="px-7 py-3 rounded-lg bg-[#f36b60] hover:bg-[#e0584d] text-[#170d0d] font-bold text-sm shrink-0 cursor-pointer transition-all shadow-md"
            >
              {isAr ? 'ابدأ محادثة' : 'START TALKING'}
            </button>
          </div>
        </section>
      </main>

      {/* 04 Site footer */}
      <SiteFooter theme={theme} language={language} />
    </motion.div>
  );
};
