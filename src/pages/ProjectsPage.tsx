import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SiteFooter } from '../SiteFooter';
import { PROJECTS, ProjectItem } from '../portfolioData';
import { SubpageHeroHeader } from '../components/SectionHeading';

const GithubIcon: React.FC<{ size?: number; className?: string }> = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface ProjectsPageProps {
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  theme = 'dark',
  language = 'ar',
}) => {
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const navigate = useNavigate();

  const [filter, setFilter] = useState<'all' | 'next' | 'fullstack' | 'ui'>('all');

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === 'next') return p.tags.some((t) => t.includes('Next') || t.includes('React'));
    if (filter === 'fullstack') return p.tags.some((t) => t.includes('Full Stack') || t.includes('Appwrite') || t.includes('Clerk') || t.includes('Node'));
    if (filter === 'ui') return p.tags.some((t) => t.includes('Tailwind') || t.includes('UI/UX') || t.includes('GSAP'));
    return true;
  });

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
      data-node-id="20:109"
      data-name="04 · Projects · ar · night · /projects"
    >
      {/* Main content without bulky navbar */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto">
        {/* ========================================================= */}
        {/* 02 Hero                                                   */}
        {/* ========================================================= */}
        <SubpageHeroHeader
          eyebrow={isAr ? '04 / معرض الأعمال' : '04 / SELECTED WORK'}
          backLabel={isAr ? 'الرئيسية' : 'Back Home'}
          onBack={() => navigate('/')}
          titleLine1={isAr ? 'مشاريع' : 'SELECTED'}
          titleHighlight={isAr ? 'مختارة' : 'PROJECTS'}
          subtitle={
            isAr
              ? 'مجموعة من التطبيقات والواجهات الرقمية الحديثة، صُمّمت وطُوّرت لتترك أثرًا.'
              : 'A collection of digital products and web applications designed and built to create real impact.'
          }
          isDark={isDark}
          isAr={isAr}
        />

        {/* ========================================================= */}
        {/* 03 Project Grid                                           */}
        {/* ========================================================= */}
        <section
          className="w-full px-5 sm:px-10 md:px-[72px] lg:px-20 xl:px-24 py-12 lg:py-20"
          data-node-id="20:140"
          data-name="03 Project grid"
        >
          {/* Unified Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pb-8 text-xs sm:text-sm font-mono">
            {(
              [
                { id: 'all', labelAr: `كل الأعمال [${PROJECTS.length}]`, labelEn: `ALL WORK [${PROJECTS.length}]` },
                { id: 'next', labelAr: 'رياكت و Next.js', labelEn: 'Next.js / React' },
                { id: 'fullstack', labelAr: 'تطوير شامل', labelEn: 'Fullstack & API' },
                { id: 'ui', labelAr: 'واجهات وتصميم', labelEn: 'UI/UX & Interactions' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2 rounded-none border border-transparent transition-colors cursor-pointer active:border-white active:ring-2 active:ring-white ${
                    isAr ? 'font-cairo' : 'font-mono'
                  } ${
                    active
                      ? 'bg-[#f05246] text-white font-bold'
                      : isDark
                      ? 'bg-[#121217] text-[#b8b8b2] hover:bg-[#191922] hover:text-white'
                      : 'bg-[#f2e9d6] text-[#4e4a42] hover:bg-[#ebe0c8] hover:text-[#161619]'
                  }`}
                >
                  {isAr ? tab.labelAr : tab.labelEn}
                </button>
              );
            })}
          </div>

          {/* Projects Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 pt-10">
            {filteredProjects.map((proj: ProjectItem) => (
              <div
                key={proj.id}
                className={`group rounded-none border-0 overflow-hidden flex flex-col justify-between transition-colors duration-200 ${
                  isDark
                    ? 'bg-[#121217] hover:bg-[#191922]'
                    : 'bg-[#f2e9d6] hover:bg-[#ebe0c8]'
                }`}
              >
                {/* Image Cover */}
                <div
                  onClick={() => navigate(`/case-study/${proj.id}`)}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-black/40 cursor-pointer"
                >
                  <img
                    src={proj.image}
                    alt={proj.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-none bg-black/80 backdrop-blur-md font-mono text-xs text-[#f05246] font-bold">
                    {proj.num}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div
                      onClick={() => navigate(`/case-study/${proj.id}`)}
                      className="flex items-center justify-between mb-2 cursor-pointer"
                    >
                      <h3
                        className={`${
                          isAr ? 'font-cairo font-bold' : 'font-sans font-bold'
                        } text-2xl group-hover:text-[#f05246] transition-colors ${
                          isDark ? 'text-white' : 'text-neutral-900'
                        }`}
                      >
                        {proj.title}
                      </h3>
                      <span className="text-xl text-[#f05246] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                        {isAr ? '↖' : '↗'}
                      </span>
                    </div>

                    <p
                      className={`text-sm sm:text-base leading-relaxed mb-4 ${
                        isDark ? 'text-[#b1b1ac]' : 'text-neutral-600'
                      }`}
                    >
                      {isAr ? proj.desc : proj.descEn}
                    </p>

                    {/* Tag Chips */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {proj.tags.map((tag: string) => (
                        <span
                          key={tag}
                          className={`font-mono text-xs px-2.5 py-0.5 rounded-none ${
                            isDark
                              ? 'bg-black/45 text-neutral-300'
                              : 'bg-[#FAF4E6] text-neutral-800'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions: Live Demo + Github + Case Study */}
                  <div className="flex items-center justify-between pt-4">
                    <div className="flex items-center gap-3">
                      {proj.demo && (
                        <a
                          href={proj.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1.5 px-4 py-2 rounded-none bg-[#f05246] hover:bg-[#dc4438] text-white font-bold text-xs border border-transparent active:border-white active:ring-2 active:ring-white shadow-none transition-colors"
                        >
                          <span>{isAr ? 'معاينة حية' : 'Live Demo'}</span>
                          <ArrowUpRight size={14} />
                        </a>
                      )}

                      {proj.github && (
                        <a
                          href={proj.github}
                          target="_blank"
                          rel="noreferrer"
                          className={`flex items-center gap-1.5 px-3 py-2 rounded-none border border-transparent text-xs font-mono shadow-none transition-colors active:border-white active:ring-2 active:ring-white ${
                            isDark
                              ? 'bg-black/45 hover:bg-[#f05246] text-white'
                              : 'bg-[#FAF4E6] hover:bg-[#f05246] text-neutral-800 hover:text-white'
                          }`}
                        >
                          <GithubIcon size={14} />
                          <span>{isAr ? 'المصدر' : 'Code'}</span>
                        </a>
                      )}
                    </div>

                    <button
                      onClick={() => navigate(`/case-study/${proj.id}`)}
                      className={`text-xs ${isAr ? 'font-cairo' : 'font-mono'} text-[#f05246] hover:underline transition-colors cursor-pointer`}
                    >
                      {isAr ? 'دراسة الحالة ↗' : 'Case Study ↗'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 04 Site footer */}
      <SiteFooter theme={theme} language={language} />
    </motion.div>
  );
};
