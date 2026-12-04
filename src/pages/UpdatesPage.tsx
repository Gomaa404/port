import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { SiteFooter } from '../SiteFooter';
import { PROJECT_UPDATES, ProjectUpdateItem } from '../portfolioData';
import { SubpageHeroHeader } from '../components/SectionHeading';

const GithubIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 16,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface UpdatesPageProps {
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
}

const UpdateCard: React.FC<{
  item: ProjectUpdateItem;
  isDark: boolean;
  isAr: boolean;
  onOpenCaseStudy: (id: number) => void;
}> = ({ item, isDark, isAr, onOpenCaseStudy }) => {
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);
  const currentScreen = item.screens[activeScreenIdx] || item.screens[0];
  const highlights = isAr ? item.highlightsAr : item.highlightsEn;

  return (
    <div
      className={`group rounded-none border-0 overflow-hidden flex flex-col justify-between transition-colors duration-200 ${
        isDark
          ? 'bg-[#121217] hover:bg-[#191922]'
          : 'bg-[#f2e9d6] hover:bg-[#ebe0c8]'
      }`}
    >
      {/* Active Screen Cover */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/40">
        <img
          src={currentScreen.image}
          alt={`${item.title} — ${isAr ? currentScreen.labelAr : currentScreen.labelEn}`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />

        <div className="absolute top-4 start-4 px-3 py-1 rounded-none bg-[#f05246] text-white font-mono text-[11px] font-bold">
          {isAr ? item.badgeAr : item.badgeEn}
        </div>

        <div className="absolute top-4 end-4 px-3 py-1 rounded-none bg-black/80 backdrop-blur-md font-mono text-xs text-[#f05246] font-bold">
          {item.num}
        </div>

        <div className="absolute bottom-3 start-4 px-2.5 py-1 bg-black/80 backdrop-blur-md text-white text-[11px] font-mono">
          {isAr ? currentScreen.labelAr : currentScreen.labelEn}
        </div>
      </div>

      {/* Multi-Screen Switcher Strip */}
      {item.screens.length > 1 && (
        <div
          className={`px-6 sm:px-8 pt-4 flex flex-wrap items-center gap-2 ${
            isDark ? 'border-b border-white/[0.06] pb-4' : 'border-b border-[#161619]/[0.07] pb-4'
          }`}
        >
          {item.screens.map((screen, idx) => {
            const selected = idx === activeScreenIdx;
            return (
              <button
                key={screen.image}
                type="button"
                onClick={() => setActiveScreenIdx(idx)}
                className={`px-2.5 py-1 text-[11px] font-mono transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[#f05246] text-white font-bold'
                    : isDark
                    ? 'bg-black/45 text-[#b8b8b2] hover:text-white'
                    : 'bg-[#FAF4E6] text-[#4e4a42] hover:text-[#161619]'
                }`}
              >
                {String(idx + 1).padStart(2, '0')} · {isAr ? screen.labelAr : screen.labelEn}
              </button>
            );
          })}
        </div>
      )}

      {/* Card Body */}
      <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-3 mb-2">
            <h3
              className={`${
                isAr ? 'font-cairo font-bold' : 'font-sans font-bold'
              } text-2xl transition-colors group-hover:text-[#f05246] ${
                isDark ? 'text-white' : 'text-neutral-900'
              }`}
            >
              {item.title}
            </h3>
            <span
              dir="ltr"
              className={`font-mono text-[11px] px-2 py-0.5 shrink-0 ${
                isDark
                  ? 'bg-black/50 text-[#a3a39d]'
                  : 'bg-[#FAF4E6] text-[#5c574e]'
              }`}
            >
              {item.versionTag}
            </span>
          </div>

          <p
            className={`text-sm sm:text-base leading-relaxed mb-4 ${
              isDark ? 'text-[#b1b1ac]' : 'text-neutral-600'
            }`}
          >
            {isAr ? item.summaryAr : item.summaryEn}
          </p>

          {/* Release Highlights */}
          <ul className="space-y-1.5 mb-5">
            {highlights.map((point) => (
              <li key={point} className="flex items-start gap-2 text-xs sm:text-[13px]">
                <Check size={14} className="text-[#f05246] shrink-0 mt-0.5" />
                <span className={isDark ? 'text-[#d4d4ce]' : 'text-[#2a2722]'}>
                  {point}
                </span>
              </li>
            ))}
          </ul>

          {/* Tech Tags */}
          <div dir="ltr" className="flex flex-wrap gap-2 mb-6">
            {item.tags.map((tag) => (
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

        {/* Actions */}
        <div className="flex items-center justify-between pt-4">
          <div className="flex items-center gap-3">
            {item.demo && (
              <a
                href={item.demo}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-none bg-[#f05246] hover:bg-[#dc4438] text-white font-bold text-xs border border-transparent active:border-white active:ring-2 active:ring-white shadow-none transition-colors"
              >
                <span>{isAr ? 'معاينة حية' : 'Live Demo'}</span>
                <ArrowUpRight size={14} />
              </a>
            )}

            {item.github && (
              <a
                href={item.github}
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

          {item.caseStudyId && (
            <button
              type="button"
              onClick={() => onOpenCaseStudy(item.caseStudyId!)}
              className={`text-xs ${
                isAr ? 'font-cairo' : 'font-mono'
              } text-[#f05246] hover:underline transition-colors cursor-pointer`}
            >
              {isAr ? 'دراسة الحالة ↗' : 'Case Study ↗'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const UpdatesPage: React.FC<UpdatesPageProps> = ({
  theme = 'dark',
  language = 'ar',
}) => {
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const navigate = useNavigate();

  const [filter, setFilter] = useState<'all' | 'webapp' | 'redesign' | 'landing'>('all');

  const filteredUpdates = PROJECT_UPDATES.filter((item) =>
    filter === 'all' ? true : item.category === filter
  );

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
      data-name="Updates Page"
    >
      <main className="flex-1 w-full max-w-[1440px] mx-auto">
        <SubpageHeroHeader
          eyebrow={isAr ? '03 / التحديثات' : '03 / UPDATES'}
          backLabel={isAr ? 'الرئيسية' : 'Back Home'}
          onBack={() => navigate('/')}
          titleLine1={isAr ? 'أحدث' : 'LATEST'}
          titleHighlight={isAr ? 'التحديثات' : 'UPDATES'}
          subtitle={
            isAr
              ? 'متابعة مستمرة لأحدث الإصدارات، وإعادة التصميم، والشاشات المحدّثة في مشاريع المستودعات الحية.'
              : 'Ongoing release highlights, UI redesigns, and newly updated interfaces across live repositories.'
          }
          isDark={isDark}
          isAr={isAr}
        />

        <section className="w-full px-5 sm:px-10 md:px-[72px] lg:px-20 xl:px-24 py-12 lg:py-20">
          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pb-8 text-xs sm:text-sm font-mono">
            {(
              [
                {
                  id: 'all',
                  labelAr: `الكل [${PROJECT_UPDATES.length}]`,
                  labelEn: `ALL [${PROJECT_UPDATES.length}]`,
                },
                { id: 'webapp', labelAr: 'تطبيقات ويب', labelEn: 'Web Apps' },
                { id: 'redesign', labelAr: 'إعادة تصميم', labelEn: 'Redesigns' },
                { id: 'landing', labelAr: 'واجهات وهبوط', labelEn: 'Landing UI' },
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

          {/* Updates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 pt-6">
            {filteredUpdates.map((item) => (
              <UpdateCard
                key={item.id}
                item={item}
                isDark={isDark}
                isAr={isAr}
                onOpenCaseStudy={(id) => navigate(`/case-study/${id}`)}
              />
            ))}
          </div>
        </section>
      </main>

      <SiteFooter theme={theme} language={language} />
    </motion.div>
  );
};

export default UpdatesPage;
