import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SpotlightCard } from './motionUtils';

gsap.registerPlugin(ScrollTrigger);

const GithubIcon: React.FC<{ size?: number; className?: string }> = ({ size = 16, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export interface ProjectCardData {
  id: string;
  num: string;
  title: string;
  categoryEn: string;
  categoryAr: string;
  descEn: string;
  descAr: string;
  year: string;
  bgDark: string;
  bgLight: string;
  accentDark: string;
  accentLight: string;
  tags: string[];
  tagsAr?: string[];
  image: string;
  demo: string;
  github: string;
  caseStudyId?: string;
}

const PROJECTS_DATA: ProjectCardData[] = [
  {
    id: 'ecommerce',
    num: '01',
    title: 'E-COMMERCE APP',
    categoryEn: 'STOREFRONT & FULL PLATFORM',
    categoryAr: 'متجر إلكتروني وتجربة شراء متكاملة',
    descEn: 'Full-featured e-commerce storefront built with TypeScript and Next.js. Product catalog, cart, and clean checkout flow.',
    descAr: 'متجر إلكتروني متكامل مبني بـ TypeScript و Next.js يتضمن تصفح المنتجات، سلة المشتريات، وتجربة دفع سريعة.',
    year: '2025',
    bgDark: 'bg-[#291e36]',
    bgLight: 'bg-[#3b2c4e]',
    accentDark: '#c9b4df',
    accentLight: '#ebdff7',
    tags: ['TYPESCRIPT', 'NEXT.JS', 'VERCEL'],
    tagsAr: ['تايب سكريبت', 'نيكست جي إس', 'فيرسل'],
    image: '/projects/ecommerce.webp',
    demo: 'https://e-commerce-gamma-pearl-64.vercel.app',
    github: 'https://github.com/Gomaa404/e-commerce',
  },
  {
    id: 'linkedin-feed',
    num: '02',
    title: 'LINKEDIN FEED',
    categoryEn: 'SOCIAL FEED & INTERACTIONS',
    categoryAr: 'خلاصة وتفاعل اجتماعي متجاوب',
    descEn: 'A social feed UI inspired by LinkedIn — post creation, like/comment interactions, and a responsive layout.',
    descAr: 'واجهة خلاصة اجتماعية تفاعلية مستوحاة من LinkedIn تتضمن نشر المحتوى والتفاعل والإعجاب بتصميم متجاوب.',
    year: '2024',
    bgDark: 'bg-[#152329]',
    bgLight: 'bg-[#1f343d]',
    accentDark: '#96e4fa',
    accentLight: '#c4f2fc',
    tags: ['REACT', 'JAVASCRIPT', 'CSS'],
    tagsAr: ['رياكت', 'جافا سكريبت', 'واجهات تفاعلية'],
    image: '/projects/linkedin-post.webp',
    demo: 'https://linked-post-seven.vercel.app',
    github: 'https://github.com/Gomaa404/linked-Post',
  },
  {
    id: 'mealify',
    num: '03',
    title: 'MEALIFY',
    categoryEn: 'RESTAURANT LANDING PAGE',
    categoryAr: 'صفحة هبوط مطعم تفاعلية',
    descEn: 'Polished restaurant landing page built with pure HTML & CSS. Smooth sections, responsive grid and modern layout.',
    descAr: 'صفحة هبوط أنيقة لمطعم مبنية بـ HTML و CSS مع أقسام انسيابية وعرض جذاب لقوائم الطعام.',
    year: '2024',
    bgDark: 'bg-[#402914]',
    bgLight: 'bg-[#614022]',
    accentDark: '#fad096',
    accentLight: '#fae3be',
    tags: ['HTML5', 'CSS3', 'RESPONSIVE'],
    tagsAr: ['إتش تي إم إل 5', 'سي إس إس 3', 'تصميم متجاوب'],
    image: '/projects/mealify.webp',
    demo: 'https://gomaa404.github.io/Mealify-page/',
    github: 'https://github.com/Gomaa404/Mealify-page',
  },
  {
    id: 'cruds',
    num: '04',
    title: 'CRUD DASHBOARD',
    categoryEn: 'DATA & LOCAL STATE APP',
    categoryAr: 'لوحة تحكم وإدارة بيانات',
    descEn: 'JavaScript CRUD application with full create, read, update, and delete operations and local persistence.',
    descAr: 'تطبيق إدارة بيانات مع دعم عمليات الإنشاء والقراءة والتعديل والحذف وإدارة الحالة المحلية.',
    year: '2024',
    bgDark: 'bg-[#1b1c22]',
    bgLight: 'bg-[#dad8d0]',
    accentDark: '#dcdce5',
    accentLight: '#161619',
    tags: ['JAVASCRIPT', 'HTML', 'STATE'],
    tagsAr: ['جافا سكريبت', 'إدارة الحالة', 'حفظ محلي'],
    image: '/projects/cruds.webp',
    demo: 'https://gomaa404.github.io/cruds/',
    github: 'https://github.com/Gomaa404/cruds',
  },
  {
    id: 'fokir',
    num: '05',
    title: 'FOKIR TEMPLATE',
    categoryEn: 'PERSONAL PORTFOLIO',
    categoryAr: 'قالب معرض أعمال وسيرة ذاتية',
    descEn: 'Responsive personal portfolio template built with CSS, HTML and Bootstrap showcasing projects and skills.',
    descAr: 'قالب معرض أعمال وسيرة ذاتية متجاوب ومتقن يعرض المهارات والأعمال بطابع بصري احترافي.',
    year: '2023',
    bgDark: 'bg-[#261d33]',
    bgLight: 'bg-[#382b4a]',
    accentDark: '#d8bbf7',
    accentLight: '#eedefa',
    tags: ['BOOTSTRAP', 'HTML', 'CSS'],
    tagsAr: ['بوتستراب', 'واجهات ويب', 'سيرة ذاتية'],
    image: '/projects/fokir.webp',
    demo: 'https://gomaa404.github.io/fokir/',
    github: 'https://github.com/Gomaa404/fokir',
  },
  {
    id: 'devfolio',
    num: '06',
    title: 'DEVFOLIO',
    categoryEn: 'DEVELOPER SHOWCASE',
    categoryAr: 'قالب مطور برمجيات متجاوب',
    descEn: 'Developer-focused portfolio HTML template with sections for projects, skills, and contact.',
    descAr: 'قالب محفظة أعمال مصمم للمطورين يتضمن أقساماً للمشاريع والمهارات ومعلومات التواصل.',
    year: '2023',
    bgDark: 'bg-[#14281e]',
    bgLight: 'bg-[#1e3b2c]',
    accentDark: '#9cf7c7',
    accentLight: '#cefbe3',
    tags: ['BOOTSTRAP', 'UI SYSTEM'],
    tagsAr: ['بوتستراب', 'أنظمة الواجهات'],
    image: '/projects/devfolio.webp',
    demo: 'https://gomaa404.github.io/DevFolio/',
    github: 'https://github.com/Gomaa404/DevFolio',
  },
  {
    id: 'bookmark',
    num: '07',
    title: 'BOOKMARK APP',
    categoryEn: 'UTILITY & WEB APP',
    categoryAr: 'مدير إشارات مرجعية للمتصفح',
    descEn: 'Browser-based bookmark manager with add, delete, and visit functionality using LocalStorage.',
    descAr: 'أداة حفظ وإدارة الإشارات المرجعية للمواقع مع الحفظ التلقائي في الذاكرة المحلية.',
    year: '2023',
    bgDark: 'bg-[#33171f]',
    bgLight: 'bg-[#4a222d]',
    accentDark: '#f79cb2',
    accentLight: '#fad0db',
    tags: ['JAVASCRIPT', 'STORAGE'],
    tagsAr: ['تخزين محلي', 'إشارات مرجعية'],
    image: '/projects/bookmark.webp',
    demo: 'https://gomaa404.github.io/Bookmark-/',
    github: 'https://github.com/Gomaa404/Bookmark-',
  },
  {
    id: 'template-one',
    num: '08',
    title: 'TEMPLATE ONE',
    categoryEn: 'LANDING PAGE ARCHITECTURE',
    categoryAr: 'قالب صفحة هبوط دلالي متكامل',
    descEn: 'Multi-section landing page template built with semantic HTML and modern CSS — pixel-perfect.',
    descAr: 'قالب موقع ويب متعدد الأقسام مبني بهيكل HTML دلالي و CSS عصرية وبدقة بكسل كاملة.',
    year: '2023',
    bgDark: 'bg-[#221b33]',
    bgLight: 'bg-[#32284a]',
    accentDark: '#c7b2f7',
    accentLight: '#e4d8fb',
    tags: ['HTML5', 'MODERN CSS'],
    tagsAr: ['إتش تي إم إل', 'سي إس إس حديثة'],
    image: '/projects/html-template.webp',
    demo: 'https://gomaa404.github.io/HTML_And_CSS_Template_One-/',
    github: 'https://github.com/Gomaa404/HTML_And_CSS_Template_One-',
  },
];

interface GsapProjectsSectionProps {
  sectionId?: string;
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
  onOpenCaseStudy?: (id: string) => void;
  onNavigateToProjects?: () => void;
}

export const GsapProjectsSection: React.FC<GsapProjectsSectionProps> = ({
  sectionId = 'selected-work',
  theme = 'dark',
  language = 'ar',
  onNavigateToProjects,
}) => {
  const isDark = theme === 'dark';
  const isAr = language === 'ar';

  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const [, setScrollProgress] = useState(0);
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const ctx = gsap.context(() => {
      const calculateDistance = () => {
        const trackWidth = track.scrollWidth;
        const viewportWidth = window.innerWidth;
        return Math.max(0, trackWidth - viewportWidth + (window.innerWidth < 640 ? 60 : 140));
      };

      const distance = calculateDistance();
      if (distance <= 0) return;

      const targetTranslation = isAr ? distance : -distance;

      const st = ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: () => `+=${Math.max(distance * 1.3, 2000)}`,
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          setScrollProgress(p);

          const idx = Math.min(PROJECTS_DATA.length - 1, Math.floor(p * PROJECTS_DATA.length));
          setActiveProjectIdx(idx);

          if (progressFillRef.current) {
            progressFillRef.current.style.width = `${Math.min(100, Math.max(0, p * 100))}%`;
          }

          gsap.set(track, {
            x: targetTranslation * p,
            ease: 'none',
          });
        },
      });

      return () => {
        st.kill();
      };
    }, container);

    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      ctx.revert();
      window.removeEventListener('resize', handleResize);
    };
  }, [isAr, isDark]);


  return (
    <section
      id={sectionId}
      ref={containerRef}
      dir={isAr ? 'rtl' : 'ltr'}
      className={`relative w-full h-screen overflow-hidden flex flex-col justify-between py-8 sm:py-10 select-none transition-colors duration-200 ${
        isDark ? 'bg-black text-[#f1f1ef]' : 'bg-white text-[#111111]'
      }`}
      data-node-id="gsap-horizontal-projects"
    >
      {/* ------------------------------------------------------------------ */}
      {/* 1. SECTION TOP BAR: Header, Counter, & Interactive Direction Arrow */}
      {/* ------------------------------------------------------------------ */}
      <div className="w-full px-6 sm:px-10 lg:px-14 shrink-0 flex items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 rounded-full bg-[#f05246] animate-pulse" />
            <p
              className={`${
                isAr ? 'font-cairo' : 'font-mono'
              } text-[13px] sm:text-[14px] uppercase tracking-wider ${
                isDark ? 'text-[#adada8]' : 'text-[#595963]'
              }`}
            >
              {isAr ? '٠٦ / أعمال مختارة' : '06 / SELECTED WORK'}
            </p>
          </div>
          <div className="relative inline-block mt-1">
            <h2
              className={`${
                isAr ? 'font-cairo font-bold' : 'font-sans'
              } text-[22px] sm:text-[28px] leading-tight ${
                isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
              }`}
            >
              {isAr ? 'أعمال ومشاريع مختارة' : 'Selected Work'}
            </h2>
            <div className="h-[2px] w-2/3 bg-gradient-to-r from-[#f05246] to-transparent rounded-full mt-1" />
          </div>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2 font-mono text-[13px]">
            <span className="text-[#f05246] font-bold">
              {isAr ? '٠' + (activeProjectIdx + 1) : '0' + (activeProjectIdx + 1)}
            </span>
            <span className={isDark ? 'text-white/30' : 'text-black/30'}>/</span>
            <span className={isDark ? 'text-[#adada8]' : 'text-[#595963]'}>
              {isAr ? '٠' + PROJECTS_DATA.length : '0' + PROJECTS_DATA.length}
            </span>
          </div>

          {onNavigateToProjects && (
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              onClick={onNavigateToProjects}
              className={`text-[13px] sm:text-[14px] flex items-center gap-1.5 transition-colors cursor-pointer ${
                isDark
                  ? 'text-[#f1f1ef] hover:text-[#f05246]'
                  : 'text-[#161619] hover:text-[#b62f25]'
              }`}
            >
              <span className={isAr ? 'font-cairo font-bold' : 'font-sans'}>
                {isAr ? 'كافة المشاريع' : 'ALL PROJECTS'}
              </span>
              <span className="transition-transform duration-200">
                {isAr ? '↖' : '↗'}
              </span>
            </motion.button>
          )}
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* 2. GSAP HORIZONTAL MOVING TRACK                                    */}
      {/* ------------------------------------------------------------------ */}
      <div className="relative w-full my-auto overflow-hidden py-3 sm:py-5">
        <div
          ref={trackRef}
          className="flex items-center gap-6 sm:gap-8 px-6 sm:px-10 lg:px-14 will-change-transform"
          style={{ width: 'max-content' }}
        >
          {PROJECTS_DATA.map((proj, idx) => {
            const isCurrent = idx === activeProjectIdx;
            return (
              <SpotlightCard
                key={proj.id}
                spotlightColor={isDark ? 'rgba(240, 82, 70, 0.28)' : 'transparent'}
                className={`group cursor-pointer shrink-0 w-[84vw] sm:w-[520px] lg:w-[620px] h-[400px] sm:h-[450px] lg:h-[480px] rounded-2xl p-6 sm:p-7 flex flex-col justify-between border transition-all duration-300 ${
                  isDark
                    ? 'bg-[#0f0f14]'
                    : 'bg-white shadow-sm'
                } ${
                  isCurrent
                    ? isDark
                      ? 'border-[#f05246] shadow-[0_0_35px_rgba(240,82,70,0.28)] scale-[1.01]'
                      : 'border-[#f05246] shadow-md scale-[1.01]'
                    : isDark
                    ? 'border-white/10 hover:border-[#f05246]/70'
                    : 'border-neutral-200 hover:border-neutral-400'
                }`}
              >
                {/* Top Card Row */}
                <div className="flex items-center justify-between text-[12px] sm:text-[13px]">
                  <span
                    className={`px-2.5 py-1 rounded font-bold font-mono ${
                      isDark
                        ? 'bg-black/60 border border-[#f05246]/35 text-[#f05246]'
                        : 'bg-[#f05246]/10 border border-[#f05246]/30 text-[#f05246]'
                    }`}
                  >
                    {proj.num}
                  </span>
                  <span
                    className={`${
                      isAr
                        ? 'font-cairo font-medium text-[12px] sm:text-[13px]'
                        : 'font-mono text-[11px] sm:text-[12px] tracking-wider uppercase'
                    } ${isDark ? 'text-white/90' : 'text-neutral-700'}`}
                  >
                    {isAr ? proj.categoryAr : proj.categoryEn}
                  </span>
                  <span className={`font-mono ${isDark ? 'text-white/60' : 'text-neutral-500'}`}>
                    {proj.year}
                  </span>
                </div>

                {/* Center Showcase: Screenshot in clean frame + stylized title */}
                <div className="my-auto py-2">
                  <div
                    className={`relative w-full aspect-[16/9] sm:aspect-[16/8.5] rounded-xl overflow-hidden border ${
                      isDark
                        ? 'border-[#f05246]/30 bg-black/60 shadow-inner'
                        : 'border-neutral-200 bg-neutral-100 shadow-sm'
                    } group/img`}
                  >
                    <img
                      src={proj.image}
                      alt={proj.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end p-4">
                      <h3 className="font-sans font-bold text-white text-[22px] sm:text-[26px] tracking-tight leading-tight drop-shadow-md">
                        {proj.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Bottom Card Row: Description & Direct Working Buttons */}
                <div className="pt-4 flex items-end justify-between gap-4">
                  <div className="max-w-[420px]">
                    <p
                      className={`${
                        isAr ? 'font-cairo' : 'font-sans'
                      } text-[13px] sm:text-[14px] leading-relaxed line-clamp-2 ${
                        isDark ? 'text-[#adada8]' : 'text-neutral-600'
                      }`}
                    >
                      {isAr ? proj.descAr : proj.descEn}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                      {(isAr && proj.tagsAr ? proj.tagsAr : proj.tags).map((tag) => (
                        <span
                          key={tag}
                          className={`text-[10px] px-2.5 py-0.5 rounded ${
                            isAr ? 'font-cairo font-medium' : 'font-mono'
                          } ${
                            isDark
                              ? 'bg-white/[0.05] text-white/90'
                              : 'bg-black/[0.05] text-neutral-800'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={proj.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="h-10 px-4 rounded-full bg-[#f05246] hover:bg-[#d94237] text-white font-semibold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
                      title={isAr ? 'معاينة حية للمشروع' : 'Live Demo'}
                    >
                      <span>{isAr ? 'معاينة' : 'Demo'}</span>
                      <ArrowUpRight size={14} />
                    </a>

                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                        isDark
                          ? 'text-white bg-white/[0.06] hover:bg-[#f05246] hover:text-white'
                          : 'text-neutral-800 bg-black/[0.06] hover:bg-[#f05246] hover:text-white'
                      }`}
                      title={isAr ? 'مستودع الكود على جيت هب' : 'GitHub Repository'}
                    >
                      <GithubIcon size={16} />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* 3. SECTION BOTTOM SCRUBBER & STATUS TRACK                          */}
      {/* ------------------------------------------------------------------ */}
      <div className="w-full px-6 sm:px-10 lg:px-14 shrink-0 flex items-center justify-between gap-6 text-[12px] sm:text-[13px] font-mono">
        <div className={`flex items-center gap-2 ${isDark ? 'text-[#adada8]' : 'text-[#595963]'}`}>
          <span className="w-2 h-2 rounded-full bg-[#f05246]" />
          <span className={isAr ? 'font-cairo font-medium' : 'font-mono'}>
            {isAr ? 'تجارب ويب ومشاريع رقمية' : 'Digital Experiences & Products'}
          </span>
        </div>

        <div className={`flex-1 max-w-[280px] h-[3px] rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-black/10'}`}>
          <div
            ref={progressFillRef}
            className="h-full bg-[#f05246] rounded-full transition-all duration-75"
            style={{ width: '12%' }}
          />
        </div>

        <div className={`hidden sm:block ${isDark ? 'text-[#adada8]' : 'text-[#595963]'}`}>
          {isAr ? '٠٨ مشاريع حقيقية' : '08 REAL PROJECTS'}
        </div>
      </div>
    </section>
  );
};
