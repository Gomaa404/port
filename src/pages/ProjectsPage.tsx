import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SiteFooter } from '../SiteFooter';
import { PROJECTS, ProjectItem } from '../portfolioData';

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
        isDark ? 'bg-[#08090b] text-[#f1f1ef]' : 'bg-white text-[#111111]'
      }`}
      data-node-id="20:109"
      data-name="04 · Projects · ar · night · /projects"
    >
      {/* Main content without bulky navbar */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto">
        {/* ========================================================= */}
        {/* 02 Hero                                                   */}
        {/* ========================================================= */}
        <section
          className="relative w-full px-6 sm:px-10 lg:px-14 pt-24 sm:pt-28 pb-16 lg:pb-20 overflow-hidden"
          data-node-id="20:135"
          data-name="02 Hero"
        >
          <div className="flex items-center justify-between pb-4 mb-8">
            <p
              className={`${
                isAr ? 'font-cairo' : 'font-mono'
              } text-[13px] sm:text-[15px] uppercase tracking-wider text-[#f05246]`}
              data-node-id="20:136"
            >
              {isAr ? '٠٤ / معرض الأعمال' : '04 / SELECTED WORK'}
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
                <span>{isAr ? 'مشاريع' : 'SELECTED'}</span>
                <br />
                <span className="text-[#f36b60]">
                  {isAr ? 'مختارة' : 'PROJECTS'}
                </span>
              </h1>
              <div className="h-[2.5px] w-1/2 bg-gradient-to-r from-[#f36b60] to-transparent rounded-full mt-2" />
            </div>

            <p
              className={`max-w-[480px] text-lg sm:text-xl lg:text-[19px] leading-relaxed pt-2 ${
                isDark ? 'text-[#b1b1ac]' : 'text-[#595963]'
              }`}
              data-node-id="20:139"
            >
              {isAr
                ? 'مجموعة من التطبيقات والواجهات الرقمية الحديثة، صُمّمت وطُوّرت لتترك أثرًا.'
                : 'A collection of digital products and web applications designed and built to create real impact.'}
            </p>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 03 Project Grid                                           */}
        {/* ========================================================= */}
        <section
          className="w-full px-6 sm:px-10 lg:px-14 py-14 lg:py-20"
          data-node-id="20:140"
          data-name="03 Project grid"
        >
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-8 pb-8 text-sm sm:text-base font-mono">
            <button
              onClick={() => setFilter('all')}
              className={`transition-colors cursor-pointer ${
                filter === 'all'
                  ? 'text-[#f05246] font-bold underline underline-offset-8'
                  : isDark
                  ? 'text-[#b1b1ac] hover:text-white'
                  : 'text-neutral-500 hover:text-black'
              }`}
            >
              {isAr ? `كل الأعمال [${PROJECTS.length}]` : `ALL WORK [${PROJECTS.length}]`}
            </button>
            <button
              onClick={() => setFilter('next')}
              className={`transition-colors cursor-pointer ${
                filter === 'next'
                  ? 'text-[#f05246] font-bold underline underline-offset-8'
                  : isDark
                  ? 'text-[#b1b1ac] hover:text-white'
                  : 'text-neutral-500 hover:text-black'
              }`}
            >
              {isAr ? 'رياكت و Next.js' : 'Next.js / React'}
            </button>
            <button
              onClick={() => setFilter('fullstack')}
              className={`transition-colors cursor-pointer ${
                filter === 'fullstack'
                  ? 'text-[#f05246] font-bold underline underline-offset-8'
                  : isDark
                  ? 'text-[#b1b1ac] hover:text-white'
                  : 'text-neutral-500 hover:text-black'
              }`}
            >
              {isAr ? 'تطوير شامل' : 'Fullstack & API'}
            </button>
            <button
              onClick={() => setFilter('ui')}
              className={`transition-colors cursor-pointer ${
                filter === 'ui'
                  ? 'text-[#f05246] font-bold underline underline-offset-8'
                  : isDark
                  ? 'text-[#b1b1ac] hover:text-white'
                  : 'text-neutral-500 hover:text-black'
              }`}
            >
              {isAr ? 'واجهات وتصميم' : 'UI/UX & Interactions'}
            </button>
          </div>

          {/* Projects Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 pt-10">
            {filteredProjects.map((proj: ProjectItem) => (
              <div
                key={proj.id}
                className={`group rounded-2xl overflow-hidden border flex flex-col justify-between transition-all duration-300 hover:shadow-xl ${
                  isDark
                    ? 'bg-[#141418] border-[#34343b] hover:border-[#f05246]/60'
                    : 'bg-white border-neutral-200 hover:border-[#f05246] shadow-sm'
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
                  <div className="absolute top-4 right-4 px-3 py-1 rounded bg-black/80 backdrop-blur-md border border-white/20 font-mono text-xs text-[#f05246] font-bold">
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
                          className={`font-mono text-xs px-2.5 py-0.5 rounded-full border ${
                            isDark
                              ? 'bg-white/5 border-white/10 text-neutral-300'
                              : 'bg-neutral-100 border-neutral-200 text-neutral-800'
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
                          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#f05246] hover:bg-[#e04539] text-white font-bold text-xs transition-colors shadow-sm"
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
                          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-mono transition-colors ${
                            isDark
                              ? 'border-white/20 hover:border-white text-white'
                              : 'border-neutral-300 hover:border-neutral-900 bg-neutral-50 text-neutral-800'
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
