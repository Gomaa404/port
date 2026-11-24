import React from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import {
  Magnetic,
  FadeInWhenVisible,
  StaggerContainer,
  StaggerItem,
  SpotlightCard,
} from './motionUtils';
import { GsapProjectsSection } from './GsapProjectsSection';
import {
  BlurText,
  DecryptedText,
  ShinyText,
  Squares,
  ScrollExpandedImage,
} from './reactbits';
import { SkillsShowcase } from './SkillsShowcase';
import { MorphingStatementCard } from './MorphingStatementCard';
import { CareerJourneySection } from './CareerJourneySection';
import { PERSONAL_INFO } from './portfolioData';
import { HomeContactSection } from './HomeContactSection';
import { SiteFooter } from './SiteFooter';

interface PersonalHomeProps {
  onNavigate: (sectionId: string) => void;
  onOpenCaseStudy: (caseStudyId: string) => void;
  onOpenContact: () => void;
  onScrollToTop: () => void;
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
}

export const PersonalHome: React.FC<PersonalHomeProps> = ({
  onNavigate,
  onOpenCaseStudy,
  onOpenContact,
  onScrollToTop,
  theme = 'light',
  language = 'ar',
}) => {
  const isDark = theme === 'dark';
  const isAr = language === 'ar';

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
        className={`w-full transition-colors duration-200 ${
          isDark ? 'bg-black text-[#f1f1ef]' : 'bg-white text-[#111111]'
        }`}
        data-node-id="17:6"
        data-name="08 Personal · /"
      >
        {/* ---------------------------------------------------------------- */}
        {/* SECTION: PERSONAL INTRODUCTION (Hero)                            */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="hero"
          className="relative w-full min-h-screen min-h-[100dvh] flex flex-col justify-center px-8 sm:px-12 lg:px-16 xl:px-20 py-12 sm:py-16 lg:py-20 overflow-hidden"
          data-node-id="17:17"
          data-name="Personal introduction"
        >
          {/* Subtle Ambient Grid: ONLY in Dark Mode (In Light Mode: Clean White with No Lines) */}
          {isDark && (
            <div className="absolute inset-0 pointer-events-auto opacity-20 overflow-hidden z-0">
              <Squares
                direction="diagonal"
                speed={0.25}
                borderColor="rgba(255, 255, 255, 0.08)"
                hoverFillColor="rgba(240, 82, 70, 0.16)"
                squareSize={48}
              />
            </div>
          )}

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 my-auto">
            {/* Left/Right Column: Introductions & Headings */}
            <div className="flex-1 max-w-[855px]">
              {/* Eyebrow with React Bits DecryptedText */}
              <div
                className={`${
                  isAr ? 'font-cairo' : 'font-mono'
                } text-[13px] sm:text-[14px] uppercase tracking-wider mb-6 lg:mb-7 ${
                  isDark ? 'text-[#adada8]' : 'text-[#595963]'
                }`}
                data-node-id="17:28"
              >
                <DecryptedText
                  text={isAr ? 'مرحباً، أنا مطور واجهات أمامية' : 'HELLO, I’M A FRONTEND DEVELOPER'}
                  animateOn="view"
                  speed={35}
                  revealDirection="start"
                  className="inline-block"
                />
              </div>

              {/* Name Line 1 with React Bits BlurText */}
              <div className="select-none mb-1">
                <BlurText
                  text={isAr ? 'عبدالله محمد' : 'ABDALLAH MOHAMED'}
                  delay={60}
                  animateBy="words"
                  direction="top"
                  className={`${
                    isAr ? 'font-cairo' : 'font-sans'
                  } font-normal text-[50px] sm:text-[70px] lg:text-[88px] leading-[0.95] tracking-[-1.96px] uppercase ${
                    isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                  }`}
                />
              </div>

              {/* Name Line 2 (Pixel Font) with subtle elegant accent line under key name */}
              <div className="relative inline-block mt-1 sm:mt-2 mb-8 sm:mb-9">
                <h2
                  className="font-dot text-[64px] sm:text-[84px] lg:text-[102px] leading-[0.95] uppercase select-none text-[#f05246] transition-transform duration-300"
                  data-node-id="17:30"
                >
                  {isAr ? 'جمعة.' : 'GOMAA.'}
                </h2>
                {/* Subtle key word accent line */}
                <div className="h-[3px] w-full bg-gradient-to-r from-[#f05246] via-[#f05246]/70 to-transparent rounded-full mt-1" />
              </div>

              {/* Subtitle Statement */}
              <div
                className={`${
                  isAr ? 'font-cairo' : 'font-sans'
                } font-normal text-[19px] sm:text-[22px] lg:text-[24px] leading-[1.35] max-w-[820px] mb-9 sm:mb-11 ${
                  isDark ? 'text-[#c3c3be]' : 'text-[#44444c]'
                }`}
                data-node-id="17:31"
              >
                <p className="mb-0">
                  {isAr
                    ? 'أحول الأفكار والتصاميم إلى تجارب ويب تفاعلية'
                    : 'I turn ideas and designs into responsive,'}
                </p>
                <p>
                  {isAr
                    ? 'سريعة ومتقنة ومدروسة بأعلى معايير الجودة.'
                    : 'thoughtful experiences for the web.'}
                </p>
              </div>

              {/* Action Buttons with GSAP Magnetic Interaction */}
              <div
                className="flex flex-wrap items-center gap-4 sm:gap-6"
              >
                {/* Primary Action Button */}
                <Magnetic strength={0.22}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onNavigate('selected-work')}
                    className={`group relative bg-[#f05246] hover:bg-[#e04539] text-white font-semibold text-[15px] sm:text-[16px] h-[58px] px-8 sm:px-9 flex items-center justify-center gap-2.5 transition-all duration-200 cursor-pointer ${
                      isDark
                        ? 'hover:shadow-[0_0_24px_rgba(240,82,70,0.35)]'
                        : 'shadow-sm hover:shadow-md'
                    }`}
                    data-node-id="17:32"
                    data-name="View work — Primary action"
                  >
                    <span className={isAr ? 'font-cairo' : 'font-sans tracking-wide'}>
                      <ShinyText
                        text={isAr ? 'استعراض أعمالي' : 'VIEW MY WORK'}
                        speed={3.5}
                        shimmerColor="rgba(255, 255, 255, 0.7)"
                      />
                    </span>
                    <span className="text-[18px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      {isAr ? '↖' : '↗'}
                    </span>
                  </motion.button>
                </Magnetic>

                {/* CV Download Action Button */}
                <Magnetic strength={0.22}>
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={PERSONAL_INFO.cvUrl}
                    download="Abdallah_Mohamedgomaa_CV.pdf"
                    className={`group relative border text-[15px] sm:text-[16px] h-[58px] px-7 sm:px-8 flex items-center justify-center gap-2.5 transition-all duration-200 cursor-pointer ${
                      isDark
                        ? 'border-[#494949] hover:border-[#f1f1ef] hover:bg-white/[0.04] text-[#f1f1ef]'
                        : 'border-neutral-300 hover:border-neutral-900 bg-white hover:bg-neutral-50 text-neutral-900 shadow-sm'
                    }`}
                  >
                    <Download size={16} className="text-[#f05246]" />
                    <span className={isAr ? 'font-cairo' : 'font-sans tracking-wide'}>
                      {isAr ? 'تحميل السيرة الذاتية' : 'DOWNLOAD CV'}
                    </span>
                  </motion.a>
                </Magnetic>

                {/* Secondary Action Button */}
                <Magnetic strength={0.22}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onOpenContact}
                    className={`group relative border text-[15px] sm:text-[16px] h-[58px] px-8 sm:px-9 flex items-center justify-center gap-2.5 transition-all duration-200 cursor-pointer ${
                      isDark
                        ? 'border-[#494949] hover:border-[#f1f1ef] hover:bg-white/[0.04] text-[#f1f1ef]'
                        : 'border-neutral-300 hover:border-neutral-900 bg-white hover:bg-neutral-50 text-neutral-900 shadow-sm'
                    }`}
                    data-node-id="17:34"
                    data-name="Get in touch — Secondary action"
                  >
                    <span className={isAr ? 'font-cairo' : 'font-sans tracking-wide'}>
                      {isAr ? 'لنتحدث' : 'LET’S TALK'}
                    </span>
                    <span className="text-[18px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      {isAr ? '↖' : '↗'}
                    </span>
                  </motion.button>
                </Magnetic>
              </div>
            </div>

            {/* Hero Developer Code Matrix Card (3s Cycle between FRONT END, UI/UX, FULL STACK) */}
            <MorphingStatementCard isAr={isAr} isDark={isDark} />
          </div>
        </section>

                {/* ---------------------------------------------------------------- */}
        {/* SECTION 02: SCROLL EXPANDED PHOTO & IDENTITY (Placed after Hero) */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="bio"
          className="w-full px-4 sm:px-8 lg:px-14 py-12 sm:py-16 lg:py-20"
        >
          <ScrollExpandedImage
            src={PERSONAL_INFO.portrait}
            alt={isAr ? PERSONAL_INFO.name : PERSONAL_INFO.nameEn}
            name={isAr ? PERSONAL_INFO.name : PERSONAL_INFO.nameEn}
            role={isAr ? PERSONAL_INFO.role : PERSONAL_INFO.roleEn}
            title={
              isAr
                ? 'شغف بتحويل الأكواد إلى تجارب مستخدم حقيقية وملموسة.'
                : 'Driven by crafting clean code that transforms into genuine user delight.'
            }
            bio={
              isAr
                ? 'أركز على أحدث أدوات ومكتبات الويب مثل React، TypeScript، و Next.js مع الاهتمام بالأداء العالي وتجربة المستخدم السريعة وتطوير أنظمة Enterprise عالية الكفاءة.'
                : 'Specializing in React, TypeScript and modern web architectures with a strong eye for typography, interaction feel and high-performance frontend engineering.'
            }
            isAr={isAr}
            isDark={isDark}
            onContact={onOpenContact}
          />
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* SECTION 01: A LITTLE ABOUT ME (Frontend philosophy)              */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="about-preview"
          className="w-full px-6 sm:px-10 lg:px-14 py-14 sm:py-18 lg:py-20"
          data-node-id="17:18"
          data-name="Frontend philosophy"
        >
          <FadeInWhenVisible yOffset={25}>
            <div className="flex flex-col lg:flex-row items-start justify-between gap-6 lg:gap-12">
              {/* Eyebrow / Tag */}
              <div className="w-full lg:w-[430px] shrink-0">
                <p
                  className={`${
                    isAr ? 'font-cairo' : 'font-mono'
                  } text-[13px] sm:text-[14px] uppercase tracking-wider ${
                    isDark ? 'text-[#adada8]' : 'text-[#595963]'
                  }`}
                  data-node-id="17:42"
                >
                  {isAr ? '03 / نبذة عني وفلسفة التصميم' : '03 / ABOUT ME & PHILOSOPHY'}
                </p>
              </div>

              {/* Philosophy Statement & Subtext */}
              <div className="flex-1 max-w-[875px]">
                <h3
                  className={`${
                    isAr ? 'font-cairo' : 'font-sans'
                  } font-normal text-[26px] sm:text-[32px] leading-[1.3] mb-6 sm:mb-8 ${
                    isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                  }`}
                  data-node-id="17:43"
                >
                  <p className="mb-0">
                    {isAr
                      ? 'أبني ذلك الجزء من الويب'
                      : 'I build the part of the web'}
                  </p>
                  <p>
                    {isAr
                      ? 'الذي يراه الناس ويستخدمونه ويتذكرونه.'
                      : 'people see, use and remember.'}
                  </p>
                </h3>

                <div
                  className={`${
                    isAr ? 'font-cairo' : 'font-sans'
                  } font-normal text-[16px] sm:text-[18px] leading-[1.5] ${
                    isDark ? 'text-[#adada8]' : 'text-[#595963]'
                  }`}
                  data-node-id="17:44"
                >
                  <p className="mb-0">
                    {isAr
                      ? 'ينصب تركيزي على تطوير واجهات أمامية حديثة: تحويل المفاهيم البصرية إلى واقع ملموس'
                      : 'My focus is frontend development: bringing visual ideas to life'}
                  </p>
                  <p>
                    {isAr
                      ? 'بهيكل نظيف، ومكونات قابلة لإعادة الاستخدام، وعناية فائقة بأدق التفاصيل.'
                      : 'with clean structure, reusable components and attention to detail.'}
                  </p>
                </div>
              </div>
            </div>
          </FadeInWhenVisible>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* CAREER JOURNEY: Vertical Central Timeline (Milestones & Modal)   */}
        {/* ---------------------------------------------------------------- */}
        <CareerJourneySection theme={theme} language={language} onNavigateToAbout={() => onNavigate('about')} />

        {/* ---------------------------------------------------------------- */}
        {/* SECTION 02: WHAT I BRING (Skills & capabilities)                 */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="skills"
          className="w-full px-6 sm:px-10 lg:px-14 py-14 sm:py-18 lg:py-20"
          data-node-id="17:19"
          data-name="Skills & capabilities"
        >
          {/* Eyebrow & Title */}
          <FadeInWhenVisible yOffset={15}>
            <div className="max-w-4xl mb-10 sm:mb-12">
              <p
                className={`${
                  isAr ? 'font-cairo' : 'font-mono'
                } text-[13px] sm:text-[14px] uppercase tracking-wider mb-3 font-semibold text-[#f05246]`}
                data-node-id="17:46"
              >
                {isAr ? '05 / ما أقدمه والأنظمة التقنية' : '05 / CAPABILITIES & TECHNICAL SYSTEMS'}
              </p>
              <h3
                className={`${
                  isAr ? 'font-cairo font-bold' : 'font-sans font-medium'
                } text-2xl sm:text-3xl lg:text-4xl leading-tight mb-4 ${
                  isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                }`}
              >
                {isAr
                  ? 'أنظمة CRM و ERP، منصات SaaS، ولوحات تحكم Dashboards'
                  : 'Enterprise CRM & ERP, Scalable SaaS, and Bilingual Dashboards'}
              </h3>
              <p
                className={`${
                  isAr ? 'font-cairo' : 'font-sans'
                } text-base sm:text-lg leading-relaxed ${
                  isDark ? 'text-[#adada8]' : 'text-[#595963]'
                }`}
              >
                {isAr
                  ? 'خبرة عملية متقدمة في بناء تطبيقات مؤسسية متكاملة وسريعة تلبي احتياجات إدارة الأعمال بدقة فائقة، مع دعم كامل للغتين العربية والإنجليزية (RTL & LTR) بأعلى معايير تجربة المستخدم.'
                  : 'Specialized in crafting modern web solutions for complex business workflows, multi-tenant architectures, and real-time operational analytics with seamless Arabic RTL and English LTR UX.'}
              </p>
            </div>
          </FadeInWhenVisible>

          {/* 4-Card Grid with Stagger & Spring Lift */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Capability Card 1: CRM & ERP */}
            <StaggerItem className="h-full">
              <motion.div
                whileHover={{ y: -6, transition: { duration: 0.22, ease: 'easeOut' } }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor={isDark ? 'rgba(240, 82, 70, 0.18)' : 'transparent'}
                  className={`group p-7 lg:p-8 min-h-[230px] flex flex-col justify-between transition-colors duration-300 border h-full rounded-2xl ${
                    isDark
                      ? 'bg-[#111115] border-white/5 hover:border-[#f05246]/40 hover:shadow-[0_16px_36px_rgba(0,0,0,0.6)]'
                      : 'bg-white border-neutral-200 hover:border-[#f05246] hover:shadow-md'
                  }`}
                  data-name="CRM & ERP Systems"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <p className="font-mono text-[#f05246] text-[15px] font-bold">
                        {isAr ? '٠١' : '01'}
                      </p>
                      <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-[#f05246]/10 text-[#f05246] font-semibold">
                        {isAr ? 'أنظمة مؤسسية' : 'CRM / ERP'}
                      </span>
                    </div>
                    <h4
                      className={`${
                        isAr ? 'font-cairo font-bold' : 'font-sans font-semibold'
                      } text-[21px] sm:text-[24px] leading-[1.3] mb-3 transition-colors group-hover:text-[#f05246] ${
                        isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                      }`}
                    >
                      {isAr ? 'أنظمة CRM & ERP متكاملة' : 'Enterprise CRM & ERP Systems'}
                    </h4>
                    <p
                      className={`${
                        isAr ? 'font-cairo' : 'font-sans'
                      } font-normal text-[14px] sm:text-[15px] leading-[1.6] ${
                        isDark ? 'text-[#adada8]' : 'text-[#595963]'
                      }`}
                    >
                      {isAr
                        ? 'تطوير أنظمة متخصصة لإدارة علاقات العملاء (CRM)، ومتابعة المبيعات، الفواتير، المخزون، ودورات العمل المؤتمتة لدعم كفاءة المؤسسات والشركات.'
                        : 'End-to-end customer relationship management (CRM), sales pipelines, automated invoicing, inventory tracking, and enterprise resource planning (ERP).'}
                    </p>
                  </div>
                  <p className={`${isAr ? 'font-cairo' : 'font-mono'} text-[#f05246] text-[11px] sm:text-[12px] uppercase tracking-wider mt-6 font-semibold`}>
                    {isAr ? 'رياكت • تايب سكريبت • أتمتة الأعمال • قواعد بيانات' : 'REACT / TYPESCRIPT / WORKFLOWS / SQL'}
                  </p>
                </SpotlightCard>
              </motion.div>
            </StaggerItem>

            {/* Capability Card 2: SaaS Platforms */}
            <StaggerItem className="h-full">
              <motion.div
                whileHover={{ y: -6, transition: { duration: 0.22, ease: 'easeOut' } }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor={isDark ? 'rgba(240, 82, 70, 0.18)' : 'transparent'}
                  className={`group p-7 lg:p-8 min-h-[230px] flex flex-col justify-between transition-colors duration-300 border h-full rounded-2xl ${
                    isDark
                      ? 'bg-[#111115] border-white/5 hover:border-[#f05246]/40 hover:shadow-[0_16px_36px_rgba(0,0,0,0.6)]'
                      : 'bg-white border-neutral-200 hover:border-[#f05246] hover:shadow-md'
                  }`}
                  data-name="SaaS Platforms"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <p className="font-mono text-[#f05246] text-[15px] font-bold">
                        {isAr ? '٠٢' : '02'}
                      </p>
                      <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-[#f05246]/10 text-[#f05246] font-semibold">
                        {isAr ? 'منصات سحابية' : 'SAAS PLATFORMS'}
                      </span>
                    </div>
                    <h4
                      className={`${
                        isAr ? 'font-cairo font-bold' : 'font-sans font-semibold'
                      } text-[21px] sm:text-[24px] leading-[1.3] mb-3 transition-colors group-hover:text-[#f05246] ${
                        isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                      }`}
                    >
                      {isAr ? 'منصات سحابية (SaaS)' : 'SaaS Platforms & Web Apps'}
                    </h4>
                    <p
                      className={`${
                        isAr ? 'font-cairo' : 'font-sans'
                      } font-normal text-[14px] sm:text-[15px] leading-[1.6] ${
                        isDark ? 'text-[#adada8]' : 'text-[#595963]'
                      }`}
                    >
                      {isAr
                        ? 'بناء منصات برمجيات كخدمة سحابية تدعم الاشتراكات، الحسابات والفرق المتعددة (Multi-tenant)، المصادقة الآمنة، وبوابات الدفع الإلكتروني بأعلى أداء.'
                        : 'Scalable multi-tenant SaaS platforms, subscription tiers, secure authentication, team access control, and payment gateway integrations.'}
                    </p>
                  </div>
                  <p className={`${isAr ? 'font-cairo' : 'font-mono'} text-[#f05246] text-[11px] sm:text-[12px] uppercase tracking-wider mt-6 font-semibold`}>
                    {isAr ? 'نيكست جي إس • مصادقة آمنة • اشتراكات • واجهات برمجية' : 'NEXT.JS / AUTH / SUBSCRIPTIONS / APIS'}
                  </p>
                </SpotlightCard>
              </motion.div>
            </StaggerItem>

            {/* Capability Card 3: Dashboards */}
            <StaggerItem className="h-full">
              <motion.div
                whileHover={{ y: -6, transition: { duration: 0.22, ease: 'easeOut' } }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor={isDark ? 'rgba(240, 82, 70, 0.18)' : 'transparent'}
                  className={`group p-7 lg:p-8 min-h-[230px] flex flex-col justify-between transition-colors duration-300 border h-full rounded-2xl ${
                    isDark
                      ? 'bg-[#111115] border-white/5 hover:border-[#f05246]/40 hover:shadow-[0_16px_36px_rgba(0,0,0,0.6)]'
                      : 'bg-white border-neutral-200 hover:border-[#f05246] hover:shadow-md'
                  }`}
                  data-name="Interactive Dashboards"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <p className="font-mono text-[#f05246] text-[15px] font-bold">
                        {isAr ? '٠٣' : '03'}
                      </p>
                      <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-[#f05246]/10 text-[#f05246] font-semibold">
                        {isAr ? 'لوحات تحكم' : 'DASHBOARDS'}
                      </span>
                    </div>
                    <h4
                      className={`${
                        isAr ? 'font-cairo font-bold' : 'font-sans font-semibold'
                      } text-[21px] sm:text-[24px] leading-[1.3] mb-3 transition-colors group-hover:text-[#f05246] ${
                        isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                      }`}
                    >
                      {isAr ? 'لوحات تحكم تفاعلية (Dashboards)' : 'Interactive Admin Dashboards'}
                    </h4>
                    <p
                      className={`${
                        isAr ? 'font-cairo' : 'font-sans'
                      } font-normal text-[14px] sm:text-[15px] leading-[1.6] ${
                        isDark ? 'text-[#adada8]' : 'text-[#595963]'
                      }`}
                    >
                      {isAr
                        ? 'لوحات تحكم بيانية حية، متابعة دقيقة لمؤشرات الأداء KPIs، وجداول بيانات ذكية مع فلاتر وبحث فوري وتصدير للبيانات ورسوم بيانية تفاعلية.'
                        : 'Real-time analytics dashboards, KPI monitoring, interactive charts, and high-performance data tables with instant filtering, search, and CSV/PDF export.'}
                    </p>
                  </div>
                  <p className={`${isAr ? 'font-cairo' : 'font-mono'} text-[#f05246] text-[11px] sm:text-[12px] uppercase tracking-wider mt-6 font-semibold`}>
                    {isAr ? 'جداول بيانات • رسوم بيانية • مؤشرات أداء فورية' : 'DATA TABLES / CHARTS / REAL-TIME KPIS'}
                  </p>
                </SpotlightCard>
              </motion.div>
            </StaggerItem>

            {/* Capability Card 4: Bilingual RTL & LTR */}
            <StaggerItem className="h-full">
              <motion.div
                whileHover={{ y: -6, transition: { duration: 0.22, ease: 'easeOut' } }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor={isDark ? 'rgba(240, 82, 70, 0.18)' : 'transparent'}
                  className={`group p-7 lg:p-8 min-h-[230px] flex flex-col justify-between transition-colors duration-300 border h-full rounded-2xl ${
                    isDark
                      ? 'bg-[#111115] border-white/5 hover:border-[#f05246]/40 hover:shadow-[0_16px_36px_rgba(0,0,0,0.6)]'
                      : 'bg-white border-neutral-200 hover:border-[#f05246] hover:shadow-md'
                  }`}
                  data-name="Bilingual RTL & LTR"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <p className="font-mono text-[#f05246] text-[15px] font-bold">
                        {isAr ? '٠٤' : '04'}
                      </p>
                      <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-[#f05246]/10 text-[#f05246] font-semibold">
                        {isAr ? 'ثنائي اللغة' : 'BILINGUAL (RTL & LTR)'}
                      </span>
                    </div>
                    <h4
                      className={`${
                        isAr ? 'font-cairo font-bold' : 'font-sans font-semibold'
                      } text-[21px] sm:text-[24px] leading-[1.3] mb-3 transition-colors group-hover:text-[#f05246] ${
                        isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                      }`}
                    >
                      {isAr ? 'دعم كامل للغتين (عربي وإنجليزي)' : 'Native Bilingual RTL & LTR'}
                    </h4>
                    <p
                      className={`${
                        isAr ? 'font-cairo' : 'font-sans'
                      } font-normal text-[14px] sm:text-[15px] leading-[1.6] ${
                        isDark ? 'text-[#adada8]' : 'text-[#595963]'
                      }`}
                    >
                      {isAr
                        ? 'تطوير واجهات متقنة تدعم التبديل السلس بين العربية والإنجليزية، مع ضبط دقيق لاتجاه النصوص والعناصر وتناسق الخطوط وتجربة الاستخدام دون أي خلل.'
                        : 'Pixel-perfect bidirectional layout engineering with seamless Arabic RTL and English LTR switching, typography hierarchy, and culturally adapted UX.'}
                    </p>
                  </div>
                  <p className={`${isAr ? 'font-cairo' : 'font-mono'} text-[#f05246] text-[11px] sm:text-[12px] uppercase tracking-wider mt-6 font-semibold`}>
                    {isAr ? 'عربي RTL • إنجليزي LTR • توطين رقمي متكامل' : 'ARABIC RTL / ENGLISH LTR / LOCALIZATION'}
                  </p>
                </SpotlightCard>
              </motion.div>
            </StaggerItem>
          </StaggerContainer>

          {/* =============================================================== */}
          {/* SKILLS MARQUEE: 2-Row Moving Framework Cards with Real Icons   */}
          {/* =============================================================== */}
          <SkillsShowcase isDark={isDark} isAr={isAr} />
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* SECTION 03: SELECTED WORK (GSAP Horizontal Moving Projects)      */}
        {/* ---------------------------------------------------------------- */}
        <GsapProjectsSection
          sectionId="selected-work"
          theme={theme}
          language={language}
          onOpenCaseStudy={onOpenCaseStudy}
          onNavigateToProjects={() => onNavigate('projects')}
        />

        {/* ---------------------------------------------------------------- */}
        {/* SECTION 04: DEDICATED IN-PAGE CONTACT ME SECTION                 */}
        {/* ---------------------------------------------------------------- */}
        <HomeContactSection
          theme={theme}
          language={language}
        />

        {/* ---------------------------------------------------------------- */}
        {/* FOOTER (Unified SiteFooter)                                      */}
        {/* ---------------------------------------------------------------- */}
        <SiteFooter
          id="site-footer"
          theme={theme}
          language={language}
          onScrollToTop={onScrollToTop}
        />
      </div>
  );
};
