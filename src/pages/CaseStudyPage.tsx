import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SiteFooter } from '../SiteFooter';
import { PROJECTS } from '../portfolioData';
import { SubpageHeroHeader } from '../components/SectionHeading';

interface CaseStudyPageProps {
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({
  theme = 'dark',
  language = 'ar',
}) => {
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();

  // Find project by id or fallback to first project
  const currentProject =
    PROJECTS.find(
      (p) =>
        String(p.id) === id ||
        p.title.toLowerCase() === id?.toLowerCase() ||
        p.title.toLowerCase().replace(/\s+/g, '-') === id?.toLowerCase()
    ) || PROJECTS[0];

  const currentIndex = PROJECTS.findIndex((p) => p.id === currentProject.id);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      dir={isAr ? 'rtl' : 'ltr'}
      className={`min-h-screen flex flex-col justify-between transition-colors duration-200 ${
        isDark ? 'bg-[#08090b] text-[#f1f1ef]' : 'bg-[#FAF4E6] text-[#111111]'
      }`}
      data-node-id="20:203"
      data-name="05 · Case study · ar · night · /projects/form"
    >
      {/* Main content without bulky navbar */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto">
        {/* ========================================================= */}
        {/* 02 Hero                                                   */}
        {/* ========================================================= */}
        <SubpageHeroHeader
          eyebrow={isAr ? '05 / دراسة حالة' : '05 / CASE STUDY'}
          backLabel={isAr ? 'كل المشاريع' : 'All Projects'}
          onBack={() => navigate('/projects')}
          titleLine1={currentProject.title}
          titleHighlight={isAr ? currentProject.desc : currentProject.descEn}
          subtitle={
            isAr
              ? 'استراتيجية برمجية وهوية وتجربة رقمية متكاملة، من الفكرة الأولى إلى أدق تفاصيل الواجهة.'
              : 'Architecture, design system, and full implementation from the initial spark to polished deployment.'
          }
          isDark={isDark}
          isAr={isAr}
          compactBottom
        />

        {/* ========================================================= */}
        {/* 03 Case Study Core Details                                */}
        {/* ========================================================= */}
        <section
          className="w-full px-5 sm:px-10 md:px-[72px] lg:px-20 xl:px-24 py-12 lg:py-20"
          data-node-id="20:234"
          data-name="03 Case study"
        >
          {/* Main Hero Banner / Image */}
          <div className="relative aspect-[16/9] w-full rounded-none overflow-hidden border-0 mb-14 bg-black/60">
            <img
              src={currentProject.image}
              alt={currentProject.title}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 w-full">
                <span className="font-dot text-2xl sm:text-3xl text-white">
                  {currentProject.title} — {currentProject.num}
                </span>

                <div className="flex items-center gap-3">
                  {currentProject.demo && (
                    <a
                      href={currentProject.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="px-6 py-2.5 rounded-none bg-[#f05246] hover:bg-[#dc4438] text-white font-bold text-xs sm:text-sm flex items-center gap-2 border border-transparent active:border-white active:ring-2 active:ring-white shadow-none transition-colors cursor-pointer"
                    >
                      <span>{isAr ? 'معاينة حية' : 'Live Demo'}</span>
                      <ArrowUpRight size={16} />
                    </a>
                  )}

                  {currentProject.github && (
                    <a
                      href={currentProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2.5 rounded-none border border-transparent bg-black/60 hover:bg-[#f05246] active:border-white active:ring-2 active:ring-white text-white text-xs sm:text-sm font-mono shadow-none transition-colors cursor-pointer"
                    >
                      GitHub Repo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Core Idea & Scope Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-16">
            <div className="lg:col-span-4">
              <p
                className={`${
                  isAr ? 'font-cairo' : 'font-mono'
                } text-[14px] text-[#f36b60] uppercase tracking-wider mb-2`}
                data-node-id="20:240"
              >
                {isAr ? 'الفكرة والهدف' : 'THE CONCEPT'}
              </p>
              <h3
                className={`${
                  isAr ? 'font-cairo font-bold' : 'font-sans font-bold'
                } text-3xl sm:text-4xl leading-tight`}
                data-node-id="20:241"
              >
                {isAr ? 'ضجيج أقل. شخصية وأداء أوضح.' : 'Less noise. Clearer impact.'}
              </h3>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p
                className={`text-base sm:text-lg leading-relaxed ${
                  isDark ? 'text-[#b1b1ac]' : 'text-[#595963]'
                }`}
                data-node-id="20:242"
              >
                {isAr ? currentProject.desc : currentProject.descEn}
              </p>
              <p
                className={`text-sm sm:text-base leading-relaxed ${
                  isDark ? 'text-[#b1b1ac]' : 'text-[#595963]'
                }`}
              >
                {isAr
                  ? 'تم تصميم وبناء هذا المشروع مع التركيز على أعلى معايير الأداء والسرعة، وهندسة الكود النظيف القابل للتوسع والصيانة، وتقديم واجهة متوافقة مع كافة الشاشات والمتصفحات الحديثة.'
                  : 'Engineered with strict adherence to performance budgets, clean modular code structure, and intuitive user flows optimized across every device.'}
              </p>
            </div>

            <div className="lg:col-span-3">
              <p
                className={`${
                  isAr ? 'font-cairo' : 'font-mono'
                } text-[14px] text-[#f36b60] uppercase tracking-wider mb-3`}
                data-node-id="20:243"
              >
                {isAr ? 'التقنيات المستخدمة' : 'TECH STACK'}
              </p>
              <div className="flex flex-wrap gap-2">
                {currentProject.tags.map((tag) => (
                  <span
                    key={tag}
                    dir="ltr"
                    className="font-mono text-xs px-3 py-1 rounded-full bg-white/5 border border-current/15"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation to Next Project / All Projects */}
          <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <button
              onClick={() => navigate('/projects')}
              className="flex items-center gap-2 text-base font-semibold hover:text-[#f36b60] transition-colors cursor-pointer group"
              data-node-id="20:256"
            >
              <span>{isAr ? 'كل المشاريع' : 'All Projects'}</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>

            <button
              onClick={() => navigate(`/case-study/${nextProject.id}`)}
              className="flex items-center gap-2 text-base font-semibold hover:text-[#f36b60] transition-colors cursor-pointer group"
              data-node-id="20:257"
            >
              <span>
                {isAr
                  ? `المشروع التالي: ${nextProject.title}`
                  : `Next Project: ${nextProject.title}`}
              </span>
              <span className="text-xl transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                {isAr ? '↖' : '↗'}
              </span>
            </button>
          </div>
        </section>
      </main>

      {/* 04 Site footer */}
      <SiteFooter theme={theme} language={language} />
    </motion.div>
  );
};
