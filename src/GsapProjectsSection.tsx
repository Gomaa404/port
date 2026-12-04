import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowUpLeft } from 'lucide-react';
import { SpotlightCard } from './motionUtils';
import { ToolIconBadge } from './components/ToolIconBadge';
import { BrushUnderline, SectionEyebrow } from './components/SectionHeading';
import { smoothScrollToY } from './utils/smoothScroll';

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
    title: 'SHOPMART E-COMMERCE',
    categoryEn: 'STOREFRONT & FULL PLATFORM',
    categoryAr: 'متجر إلكتروني وتجربة شراء متكاملة',
    descEn: 'Full-featured e-commerce storefront built with TypeScript, Next.js & shadcn/ui. Product catalog, categories, cart & checkout.',
    descAr: 'متجر إلكتروني متكامل مبني بـ TypeScript و Next.js يتضمن تصفح المنتجات والفئات وسلة المشتريات وتجربة الدفع.',
    year: '2026',
    bgDark: 'bg-[#141417]',
    bgLight: 'bg-[#26262a]',
    accentDark: '#ffffff',
    accentLight: '#f1f1ef',
    tags: ['TYPESCRIPT', 'NEXT.JS', 'SHADCN/UI'],
    tagsAr: ['تايب سكريبت', 'نيكست جي إس', 'فيرسل'],
    image: '/projects/ecommerce.webp',
    demo: 'https://e-commerce-gamma-pearl-64.vercel.app',
    github: 'https://github.com/Gomaa404/e-commerce',
  },
  {
    id: 'nouxer-social',
    num: '02',
    title: 'NOUXER SOCIAL APP',
    categoryEn: 'SOCIAL PLATFORM & FEED',
    categoryAr: 'منصة تواصل اجتماعي متكاملة',
    descEn: 'Modern social network rebuilt with React 19, Tailwind v4, TanStack Query & shadcn/ui — posts, comments, bookmarks & notifications.',
    descAr: 'منصة تواصل اجتماعي محدّثة مبنية بـ React 19 و TanStack Query تتضمن النشر والتفاعل والإشعارات والمفضلة.',
    year: '2026',
    bgDark: 'bg-[#152329]',
    bgLight: 'bg-[#1f343d]',
    accentDark: '#96e4fa',
    accentLight: '#c4f2fc',
    tags: ['REACT 19', 'TAILWIND V4', 'TANSTACK'],
    tagsAr: ['رياكت 19', 'تايلويند v4', 'منصة اجتماعية'],
    image: '/projects/linkedin-post.webp',
    demo: 'https://linked-post-seven.vercel.app',
    github: 'https://github.com/Gomaa404/linked-Post',
  },
  {
    id: 'daniels',
    num: '03',
    title: 'DANIELS PORTFOLIO',
    categoryEn: 'CREATIVE PORTFOLIO & SERVICES',
    categoryAr: 'موقع أعمال وتصميم إبداعي متجاوب',
    descEn: 'Creative UI/UX portfolio featuring glassmorphism navigation, interactive typing hero, service grid & filterable project gallery.',
    descAr: 'موقع أعمال إبداعي يتميز بتأثيرات Glassmorphism وعرض الخدمات ومعرض المشاريع القابل للتصفية.',
    year: '2026',
    bgDark: 'bg-[#292216]',
    bgLight: 'bg-[#3d3321]',
    accentDark: '#e6c88a',
    accentLight: '#f5dfb1',
    tags: ['BOOTSTRAP 5', 'UI/UX', 'FILTERABLE'],
    tagsAr: ['بوتستراب 5', 'تصميم واجهات', 'معرض أعمال'],
    image: '/projects/daniels.webp',
    demo: 'https://gomaa404.github.io/Daniels/',
    github: 'https://github.com/Gomaa404/Daniels',
  },
  {
    id: 'devfolio',
    num: '04',
    title: 'DEVFOLIO REDESIGN',
    categoryEn: 'DARK GLASSMORPHISM PORTFOLIO',
    categoryAr: 'إعادة تصميم بورتفوليو بالوضع الداكن',
    descEn: 'Completely overhauled dark-theme portfolio redesign with frosted glass cards, typing animations & refined visual hierarchy.',
    descAr: 'إعادة تصميم شاملة لـ DevFolio بثيم داكن عصري وبطاقات Glassmorphism وتجربة مستخدم محسّنة بالكامل.',
    year: '2026',
    bgDark: 'bg-[#0f1c26]',
    bgLight: 'bg-[#182d3d]',
    accentDark: '#7cd4fd',
    accentLight: '#bae6fd',
    tags: ['DARK UI', 'GLASSMORPHISM', 'CSS3'],
    tagsAr: ['ثيم داكن', 'واجهات زجاجية', 'سي إس إس 3'],
    image: '/projects/devfolio.webp',
    demo: 'https://gomaa404.github.io/DevFolio/',
    github: 'https://github.com/Gomaa404/DevFolio',
  },
  {
    id: 'mealify',
    num: '05',
    title: 'MEALIFY RESTAURANT',
    categoryEn: 'RESTAURANT LANDING PAGE',
    categoryAr: 'صفحة هبوط مطعم تفاعلية',
    descEn: 'Polished restaurant landing page built with pure HTML & CSS. Smooth sections, responsive grid and modern food showcase.',
    descAr: 'صفحة هبوط أنيقة لمطعم مبنية بـ HTML و CSS مع أقسام انسيابية وعرض جذاب لقوائم الطعام.',
    year: '2026',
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
    num: '06',
    title: 'CRUD DASHBOARD',
    categoryEn: 'DATA & LOCAL STATE APP',
    categoryAr: 'لوحة تحكم وإدارة بيانات',
    descEn: 'JavaScript CRUD application with full create, read, update, and delete operations and local persistence.',
    descAr: 'تطبيق إدارة بيانات مع دعم عمليات الإنشاء والقراءة والتعديل والحذف وإدارة الحالة المحلية.',
    year: '2025',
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
    num: '07',
    title: 'FOKIR PORTFOLIO',
    categoryEn: 'AGENCY & STUDIO PORTFOLIO',
    categoryAr: 'قالب معرض أعمال وسيرة ذاتية',
    descEn: 'Responsive personal & agency portfolio built with CSS, HTML and Bootstrap showcasing services and works.',
    descAr: 'قالب معرض أعمال وسيرة ذاتية متجاوب ومتقن يعرض الخدمات والأعمال بطابع بصري احترافي.',
    year: '2026',
    bgDark: 'bg-[#141417]',
    bgLight: 'bg-[#26262a]',
    accentDark: '#ffffff',
    accentLight: '#f1f1ef',
    tags: ['BOOTSTRAP', 'HTML', 'CSS'],
    tagsAr: ['بوتستراب', 'واجهات ويب', 'سيرة ذاتية'],
    image: '/projects/fokir.webp',
    demo: 'https://gomaa404.github.io/fokir/',
    github: 'https://github.com/Gomaa404/fokir',
  },
  {
    id: 'template-one',
    num: '08',
    title: 'LEON AGENCY',
    categoryEn: 'LANDING PAGE ARCHITECTURE',
    categoryAr: 'موقع وكالة رقمية متكامل',
    descEn: 'Multi-section agency landing page built with semantic HTML5 and modern CSS — clean grid and pixel precision.',
    descAr: 'قالب موقع وكالة متعدد الأقسام مبني بهيكل HTML دلالي و CSS عصرية بدقة بكسل متناهية.',
    year: '2025',
    bgDark: 'bg-[#141417]',
    bgLight: 'bg-[#26262a]',
    accentDark: '#ffffff',
    accentLight: '#f1f1ef',
    tags: ['HTML5', 'MODERN CSS'],
    tagsAr: ['إتش تي إم إل', 'سي إس إس حديثة'],
    image: '/projects/html-template.webp',
    demo: 'https://gomaa404.github.io/HTML_And_CSS_Template_One-/',
    github: 'https://github.com/Gomaa404/HTML_And_CSS_Template_One-',
  },
  {
    id: 'bookmark',
    num: '09',
    title: 'BOOKMARK APP',
    categoryEn: 'UTILITY & WEB APP',
    categoryAr: 'مدير إشارات مرجعية للمتصفح',
    descEn: 'Browser-based bookmark manager with add, delete, and visit functionality using LocalStorage.',
    descAr: 'أداة حفظ وإدارة الإشارات المرجعية للمواقع مع الحفظ التلقائي في الذاكرة المحلية.',
    year: '2025',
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
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);

  const handleJumpToProject = (idx: number) => {
    const st = scrollTriggerRef.current;
    if (!st) return;
    const total = PROJECTS_DATA.length;
    const targetProgress =
      total <= 1
        ? 0
        : idx === 0
        ? 0
        : idx === total - 1
        ? 0.99
        : (idx + 0.15) / total;
    const targetY = st.start + (st.end - st.start) * targetProgress;
    smoothScrollToY(targetY);
  };

  useLayoutEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const calculateDistance = () => {
      const trackWidth = track.scrollWidth;
      const viewportWidth = window.innerWidth;
      const sideAllowance = viewportWidth < 640 ? 48 : viewportWidth < 1024 ? 100 : 140;
      return Math.max(0, trackWidth - viewportWidth + sideAllowance);
    };

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: () => `+=${Math.max(calculateDistance() * 1.3, 1800)}`,
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          const idx = Math.min(PROJECTS_DATA.length - 1, Math.floor(p * PROJECTS_DATA.length));
          setActiveProjectIdx(idx);

          const dist = calculateDistance();
          const targetTranslation = isAr ? dist : -dist;

          gsap.set(track, {
            x: targetTranslation * p,
            ease: 'none',
          });
        },
      });
      scrollTriggerRef.current = st;

      return () => {
        scrollTriggerRef.current = null;
        st.kill();
      };
    }, container);

    let resizeTimer: number | null = null;
    const handleResize = () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 120);
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    if (resizeObserver) resizeObserver.observe(track);
    window.addEventListener('resize', handleResize);

    return () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      if (resizeObserver) resizeObserver.disconnect();
      ctx.revert();
      window.removeEventListener('resize', handleResize);
    };
  }, [isAr]);


  return (
    <div id={sectionId} className="relative w-full">
      <section
        ref={containerRef}
        dir={isAr ? 'rtl' : 'ltr'}
        className={`relative w-full h-[100dvh] overflow-hidden flex flex-col justify-between gap-2 sm:gap-3 lg:gap-4 pt-16 pb-5 sm:pt-8 sm:pb-7 lg:pt-9 lg:pb-8 select-none transition-colors duration-200 ${
          isDark ? 'bg-black text-[#f1f1ef]' : 'bg-[#FAF4E6] text-[#161619]'
        }`}
        data-node-id="gsap-horizontal-projects"
      >
      {/* ------------------------------------------------------------------ */}
      {/* 1. SECTION TOP BAR: Header, Counter, & Interactive Direction Arrow */}
      {/* ------------------------------------------------------------------ */}
      <div className="w-full px-5 sm:px-10 md:px-[72px] lg:px-20 xl:px-24 shrink-0 flex flex-wrap items-end justify-between gap-3 sm:gap-4">
        <div>
          <SectionEyebrow
            label={isAr ? '04 / أعمال مختارة' : '04 / SELECTED WORK'}
            isDark={isDark}
            isAr={isAr}
            className="mb-2"
          />
          <h2
            className={`${
              isAr ? 'font-cairo font-black' : 'font-sans font-black'
            } text-[22px] sm:text-[32px] lg:text-[38px] leading-[1.14] tracking-tight ${
              isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
            }`}
          >
            {isAr ? (
              <>
                أعمال ومشاريع{' '}
                <span className="relative inline-block pb-1">
                  <span className="relative z-10 text-[#f05246]">مختارة</span>
                  <BrushUnderline />
                </span>
              </>
            ) : (
              <>
                Selected{' '}
                <span className="relative inline-block pb-1">
                  <span className="relative z-10 text-[#f05246]">Work</span>
                  <BrushUnderline />
                </span>
              </>
            )}
          </h2>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2 font-mono text-[13px]">
            <span className="text-[#f05246] font-bold">
              {String(activeProjectIdx + 1).padStart(2, '0')}
            </span>
            <span className={isDark ? 'text-white/30' : 'text-black/30'}>/</span>
            <span className={isDark ? 'text-[#b8b8b2]' : 'text-[#4e4a42]'}>
              {String(PROJECTS_DATA.length).padStart(2, '0')}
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
      <div className="relative w-full flex-1 min-h-0 flex items-center overflow-hidden py-1 sm:py-2">
        <div
          ref={trackRef}
          className="flex items-center gap-4 sm:gap-7 lg:gap-8 px-5 sm:px-10 md:px-[72px] lg:px-20 xl:px-24 h-full max-h-full will-change-transform"
          style={{ width: 'max-content' }}
        >
          {PROJECTS_DATA.map((proj, idx) => {
            const isCurrent = idx === activeProjectIdx;
            return (
              <SpotlightCard
                key={proj.id}
                spotlightColor={isDark ? 'rgba(240, 82, 70, 0.12)' : 'transparent'}
                className={`relative group cursor-pointer shrink-0 w-[86vw] sm:w-[540px] lg:w-[620px] xl:w-[660px] h-[min(450px,calc(100dvh-225px))] sm:h-[min(485px,calc(100dvh-230px))] lg:h-[min(510px,calc(100dvh-240px))] min-h-[270px] max-h-full rounded-none border p-4 sm:p-6 lg:p-7 flex flex-col justify-between transition-colors duration-200 overflow-hidden ${
                  isDark
                    ? isCurrent
                      ? 'bg-[#141416] border-white/25'
                      : 'bg-[#0f0f11] border-white/[0.08] hover:bg-[#141416] hover:border-white/20'
                    : isCurrent
                    ? 'bg-[#fffdf8] border-[#161619]/25'
                    : 'bg-[#f6efe0] border-[#161619]/[0.08] hover:bg-[#fffdf8] hover:border-[#161619]/20'
                }`}
              >
                {/* Top Orange Active/Hover Accent Line */}
                <div
                  className={`absolute top-0 inset-x-0 h-[2px] bg-[#f05246] transition-opacity duration-200 ${
                    isCurrent ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}
                />

                {/* Top Card Row */}
                <div className="flex items-center justify-between text-[12px] sm:text-[13px]">
                  <span
                    className={`px-2.5 py-1 rounded-none font-bold font-mono ${
                      isDark
                        ? 'bg-white/[0.06] text-[#f05246]'
                        : 'bg-[#FAF4E6] text-[#d93f34]'
                    }`}
                  >
                    {proj.num}
                  </span>
                  <span
                    className={`${
                      isAr
                        ? 'font-cairo font-medium text-[12px] sm:text-[13px]'
                        : 'font-mono text-[11px] sm:text-[12px] tracking-wider uppercase'
                    } ${isDark ? 'text-[#e5e5e0]' : 'text-[#2c2823]'}`}
                  >
                    {isAr ? proj.categoryAr : proj.categoryEn}
                  </span>
                  <span className={`font-mono ${isDark ? 'text-[#9e9e98]' : 'text-[#5c574e]'}`}>
                    {proj.year}
                  </span>
                </div>

                {/* Center Showcase: Flex-fluid screenshot frame preventing vertical card overflow */}
                <div className="flex-1 min-h-0 w-full py-2.5 flex items-center">
                  <div
                    className={`relative w-full h-full min-h-[135px] rounded-none overflow-hidden ${
                      isDark ? 'bg-black/60' : 'bg-[#FAF4E6]'
                    } group/img`}
                  >
                    <img
                      src={proj.image}
                      alt={proj.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end p-4">
                      <h3 className="font-sans font-bold text-white text-[20px] sm:text-[24px] tracking-tight leading-tight">
                        {proj.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Bottom Card Row: Description & Direct Working Buttons */}
                <div className="pt-3 sm:pt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <p
                      className={`${
                        isAr ? 'font-cairo' : 'font-sans'
                      } text-[13px] sm:text-[14px] leading-relaxed line-clamp-2 ${
                        isDark ? 'text-[#b8b8b2]' : 'text-[#4e4a42]'
                      }`}
                    >
                      {isAr ? proj.descAr : proj.descEn}
                    </p>
                    <div
                      dir={isAr ? 'rtl' : 'ltr'}
                      className="flex flex-wrap items-center justify-start gap-1.5 sm:gap-2 mt-2.5 sm:mt-3"
                    >
                      {proj.tags.map((tag) => (
                        <ToolIconBadge key={tag} name={tag} isDark={isDark} />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                    <a
                      href={proj.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="h-10 px-4 rounded-none bg-[#f05246] hover:bg-[#dc4438] text-white font-semibold text-xs flex items-center gap-1.5 border border-transparent active:border-white active:ring-2 active:ring-white shadow-none transition-colors cursor-pointer"
                      title={isAr ? 'معاينة حية للمشروع' : 'Live Demo'}
                    >
                      <span>{isAr ? 'معاينة' : 'Demo'}</span>
                      {isAr ? <ArrowUpLeft size={14} /> : <ArrowUpRight size={14} />}
                    </a>

                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`w-10 h-10 rounded-none border flex items-center justify-center shadow-none transition-colors cursor-pointer active:border-white active:ring-2 active:ring-white ${
                        isDark
                          ? 'text-[#f1f1ef] bg-transparent border-white/20 hover:bg-[#f05246] hover:border-[#f05246] hover:text-white'
                          : 'text-[#161619] bg-transparent border-[#161619]/20 hover:bg-[#f05246] hover:border-[#f05246] hover:text-white'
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
      {/* 3. SECTION BOTTOM DOT PAGINATION INDICATOR                         */}
      {/* ------------------------------------------------------------------ */}
      <div
        className="w-full px-5 sm:px-10 md:px-[72px] lg:px-20 xl:px-24 shrink-0 relative z-20 pt-2 flex items-center justify-center"
        aria-label={isAr ? 'مؤشر المشاريع' : 'Projects pagination'}
      >
        <div
          className={`inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 rounded-full border transition-colors ${
            isDark
              ? 'bg-[#121217]/85 border-white/[0.08]'
              : 'bg-[#f2e9d6]/85 border-[#161619]/[0.08]'
          }`}
        >
          {PROJECTS_DATA.map((proj, idx) => {
            const isActive = idx === activeProjectIdx;
            const isPassed = idx < activeProjectIdx;

            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => handleJumpToProject(idx)}
                aria-label={`${proj.num} - ${proj.title}`}
                aria-current={isActive ? 'step' : undefined}
                title={`${proj.num} · ${proj.title}`}
                className="p-0.5 cursor-pointer focus:outline-none group"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ease-out ${
                    isActive
                      ? 'w-7 bg-[#f05246] shadow-[0_0_10px_rgba(240,82,70,0.55)]'
                      : isPassed
                      ? 'w-2 bg-[#f05246]/45 group-hover:bg-[#f05246]/80'
                      : isDark
                      ? 'w-2 bg-white/25 group-hover:bg-white/55'
                      : 'w-2 bg-[#161619]/20 group-hover:bg-[#161619]/45'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
      </section>
    </div>
  );
};
