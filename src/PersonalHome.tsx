import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FadeInWhenVisible,
  StaggerContainer,
  StaggerItem,
  SpotlightCard,
} from './motionUtils';
import { GsapProjectsSection } from './GsapProjectsSection';
import {
  BlurText,
  Squares,
} from './reactbits';
import { SkillsShowcase } from './SkillsShowcase';
import { MorphingStatementCard } from './MorphingStatementCard';
import { AboutShowcaseSection } from './AboutShowcaseSection';
import { BrushUnderline, SectionEyebrow } from './components/SectionHeading';
import {
  CrmErpIllustration,
  SaasPlatformIllustration,
  DashboardIllustration,
  BilingualRtlLtrIllustration,
} from './components/SystemIllustrations';
import { SERVICE_PRICING_PLANS, ServicePricingPlan, STATS } from './portfolioData';
import { ShowcaseBridgeSection } from './ShowcaseBridgeSection';
import { HomeContactSection } from './HomeContactSection';
import { SiteFooter } from './SiteFooter';
import { STORAGE_KEYS, readStorage, writeStorage } from './utils/preferences';

const VALID_PLAN_IDS = new Set<ServicePricingPlan['id']>(
  SERVICE_PRICING_PLANS.map((p) => p.id)
);

function getInitialPlanId(): ServicePricingPlan['id'] {
  const stored = readStorage(STORAGE_KEYS.plan);
  if (stored && VALID_PLAN_IDS.has(stored as ServicePricingPlan['id'])) {
    return stored as ServicePricingPlan['id'];
  }
  return 'landing';
}

interface PersonalHomeProps {
  onNavigate: (sectionId: string) => void;
  onOpenCaseStudy: (caseStudyId: string) => void;
  onScrollToTop: () => void;
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
}

const LightSectionDivider: React.FC<{ visible: boolean }> = ({ visible }) => (
  <div
    aria-hidden="true"
    className={`w-full px-5 sm:px-10 md:px-[72px] lg:px-20 xl:px-24 transition-all duration-200 overflow-hidden ${
      visible ? 'py-5 sm:py-7 opacity-100' : 'h-0 py-0 opacity-0'
    }`}
  >
    <div className="h-px w-full bg-gradient-to-r from-transparent via-[#161619]/[0.07] to-transparent" />
  </div>
);

export const PersonalHome: React.FC<PersonalHomeProps> = ({
  onNavigate,
  onOpenCaseStudy,
  onScrollToTop,
  theme = 'light',
  language = 'ar',
}) => {
  const isDark = theme === 'dark';
  const isAr = language === 'ar';
  const [selectedPlanId, setSelectedPlanId] = useState<ServicePricingPlan['id']>(getInitialPlanId);

  const handlePlanChange = (planId: ServicePricingPlan['id']) => {
    setSelectedPlanId(planId);
    writeStorage(STORAGE_KEYS.plan, planId);
  };

  const scrollToContactSection = (planId?: ServicePricingPlan['id']) => {
    if (planId) {
      handlePlanChange(planId);
    }
    onNavigate('contact');
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
        className={`w-full transition-colors duration-200 ${
          isDark ? 'bg-black text-[#f1f1ef]' : 'bg-[#FAF4E6] text-[#161619]'
        }`}
        data-node-id="17:6"
        data-name="08 Personal · /"
      >
        {/* ---------------------------------------------------------------- */}
        {/* SECTION: PERSONAL INTRODUCTION (Hero)                            */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="hero"
          className="relative w-full min-h-screen min-h-[100dvh] flex flex-col justify-center px-5 sm:px-10 md:px-[72px] lg:px-20 xl:px-24 pt-20 pb-12 sm:pt-24 sm:pb-16 md:pt-24 md:pb-16 lg:pt-24 lg:pb-16 overflow-hidden"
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

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-5 sm:gap-8 lg:gap-12 my-auto">
            {/* Editorial Headline & Intro Column (Below portrait on mobile, first on desktop) */}
            <div className="order-2 lg:order-1 flex-1 max-w-[590px] w-full">
              {/* Main Display Headline matching crisp reference style */}
              <h1
                className={`${
                  isAr ? 'font-cairo font-black' : 'font-sans font-black'
                } text-[38px] min-[400px]:text-[44px] sm:text-[62px] lg:text-[72px] xl:text-[80px] leading-[1.12] tracking-tight mb-4 sm:mb-6 select-none flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-3 ${
                  isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                }`}
              >
                <BlurText
                  key={`hero-greet-${language}`}
                  text={isAr ? 'أهلاً، أنا' : "HI, I'M"}
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  staggerFrom="start"
                  trigger="load"
                  delay={120}
                  stepDuration={0.32}
                  blur={8}
                  distance={32}
                  className="inline-flex"
                />
                <motion.span
                  key={`hero-name-accent-${language}`}
                  initial={{ opacity: 0, filter: 'blur(8px)', y: -24 }}
                  animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                  transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="relative inline-block pb-1"
                >
                  <span className="relative z-10">{isAr ? 'عبدالله.' : 'ABDALLAH.'}</span>
                  <BrushUnderline thick />
                </motion.span>
              </h1>

              {/* Role Title */}
              <div
                className={`${
                  isAr ? 'font-cairo' : 'font-sans'
                } text-[19px] min-[400px]:text-[21px] sm:text-[25px] lg:text-[27px] leading-[1.6] mb-3.5 sm:mb-4 ${
                  isDark ? 'text-[#e8e8e3]' : 'text-[#23201c]'
                }`}
              >
                {isAr ? (
                  <p className="mb-0 font-bold">
                    مطور واجهات أمامية{' '}
                    <span className="relative inline-block font-extrabold">
                      <span className="relative z-10">وتطبيقات ويب</span>
                      <BrushUnderline />
                    </span>
                  </p>
                ) : (
                  <p className="mb-0 font-bold">
                    Frontend &amp;{' '}
                    <span className="relative inline-block font-extrabold">
                      <span className="relative z-10">Web Apps Developer</span>
                      <BrushUnderline />
                    </span>
                  </p>
                )}
              </div>

              {/* Concise 2-3 line intro paragraph */}
              <p
                className={`${
                  isAr ? 'font-cairo' : 'font-sans'
                } font-normal text-[15.5px] sm:text-[19px] lg:text-[20px] leading-[1.65] max-w-[520px] mb-6 sm:mb-8 ${
                  isDark ? 'text-[#c9c8c2]' : 'text-[#3c3832]'
                }`}
                data-node-id="17:31"
              >
                {isAr
                  ? 'أبني مواقع وتطبيقات ويب سريعة ومتجاوبة، وأحوّل الأفكار والتصاميم إلى تجارب استخدام حديثة وعملية.'
                  : 'I build fast, responsive websites and modern web products that turn ideas and designs into clear, real-world experiences.'}
              </p>

              {/* Pure Solid Orange Action Button (White Outline Only on Press) */}
              <div className="flex flex-col items-start w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => onNavigate('selected-work')}
                  className="group relative rounded-none bg-[#f05246] hover:bg-[#dc4438] text-white font-bold text-[15px] sm:text-[17px] h-[52px] sm:h-[60px] w-full sm:w-auto sm:min-w-[320px] px-6 sm:px-8 flex items-center justify-center gap-3 whitespace-nowrap border border-transparent active:border-white active:ring-2 active:ring-white shadow-none transition-colors duration-150 cursor-pointer"
                  data-node-id="17:32"
                  data-name="View work — Primary action"
                >
                  <span className={isAr ? 'font-cairo font-extrabold' : 'font-sans font-extrabold tracking-wide'}>
                    {isAr ? 'استعراض أعمالي' : 'VIEW MY WORK'}
                  </span>
                  <span className="text-[18px] sm:text-[19px] font-bold transition-transform duration-200 group-hover:translate-x-0.5">
                    {isAr ? '←' : '→'}
                  </span>
                </button>

                {/* Stats Row with Vertical Dividers & 4x4 Dot Matrix */}
                <div className="mt-6 sm:mt-8 w-full sm:w-auto flex flex-wrap items-center justify-between sm:justify-start gap-3 sm:gap-7">
                  {[STATS[2], STATS[1], STATS[0]].map((stat, idx) => {
                    const formattedValue = stat.value.endsWith('+')
                      ? `+${stat.value.slice(0, -1)}`
                      : stat.value;

                    return (
                      <React.Fragment key={stat.labelEn}>
                        <div className="flex flex-col items-start">
                          <span
                            dir="ltr"
                            className={`font-sans font-black text-[24px] sm:text-[34px] lg:text-[36px] leading-none tracking-tight ${
                              isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                            }`}
                          >
                            {formattedValue}
                          </span>
                          <span
                            className={`mt-1.5 text-[11.5px] sm:text-[13px] ${
                              isAr ? 'font-cairo font-medium' : 'font-sans font-medium'
                            } ${isDark ? 'text-white' : 'text-[#3c3832]'}`}
                          >
                            {isAr ? stat.labelAr : stat.labelEn}
                          </span>
                        </div>

                        {idx < 2 && (
                          <span
                            aria-hidden="true"
                            className={`h-8 sm:h-11 w-[1px] shrink-0 ${
                              isDark ? 'bg-white/25' : 'bg-[#dcd3bf]'
                            }`}
                          />
                        )}
                      </React.Fragment>
                    );
                  })}

                  {/* 4x4 Decorative Dot Matrix */}
                  <div
                    aria-hidden="true"
                    className={`hidden min-[400px]:grid grid-cols-4 gap-1.5 sm:gap-2 ${
                      isAr ? 'mr-1 sm:mr-2' : 'ml-1 sm:ml-2'
                    }`}
                  >
                    {Array.from({ length: 16 }).map((_, dotIdx) => (
                      <span
                        key={dotIdx}
                        className={`w-1.5 h-1.5 sm:w-[7px] sm:h-[7px] rounded-full ${
                          isDark ? 'bg-white' : 'bg-[#161619]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Portrait Card (First on mobile above headline, second on desktop) */}
            <div className="order-1 lg:order-2 shrink-0 flex items-center justify-center w-full lg:w-auto">
              <MorphingStatementCard isAr={isAr} isDark={isDark} />
            </div>
          </div>
        </section>

        <LightSectionDivider visible={!isDark} />

        {/* ---------------------------------------------------------------- */}
        {/* SECTION 02: TECH STACK & TOOLS MARQUEE                           */}
        {/* ---------------------------------------------------------------- */}
        <SkillsShowcase standalone isDark={isDark} isAr={isAr} />

        <LightSectionDivider visible={!isDark} />

        {/* ---------------------------------------------------------------- */}
        {/* SECTION 03: WHAT I BRING (Skills & capabilities)                 */}
        {/* ---------------------------------------------------------------- */}
        <section
          id="skills"
          className="w-full px-5 sm:px-10 md:px-[72px] lg:px-20 xl:px-24 py-12 sm:py-18 lg:py-20"
          data-node-id="17:19"
          data-name="Skills & capabilities"
        >
          {/* Eyebrow & Title */}
          <FadeInWhenVisible yOffset={15}>
            <div className="max-w-4xl mb-8 sm:mb-12" data-node-id="17:46">
              <SectionEyebrow
                label={isAr ? '03 / ما أقدمه والأنظمة التقنية' : '03 / CAPABILITIES & TECHNICAL SYSTEMS'}
                isDark={isDark}
                isAr={isAr}
              />
              <h3
                className={`${
                  isAr ? 'font-cairo font-black' : 'font-sans font-black'
                } text-[28px] sm:text-[42px] lg:text-[48px] leading-[1.16] tracking-tight mb-4 ${
                  isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                }`}
              >
                {isAr ? (
                  <>
                    أنظمة CRM و ERP، منصات SaaS، ولوحات تحكم{' '}
                    <span className="relative inline-block pb-1">
                      <span className="relative z-10 text-[#f05246]">تفاعلية</span>
                      <BrushUnderline />
                    </span>
                  </>
                ) : (
                  <>
                    Enterprise CRM, SaaS &amp;{' '}
                    <span className="relative inline-block pb-1">
                      <span className="relative z-10 text-[#f05246]">Dashboards</span>
                      <BrushUnderline />
                    </span>
                  </>
                )}
              </h3>
              <p
                className={`${
                  isAr ? 'font-cairo' : 'font-sans'
                } text-base sm:text-lg leading-relaxed ${
                  isDark ? 'text-[#b8b8b2]' : 'text-[#4e4a42]'
                }`}
              >
                {isAr
                  ? 'خبرة عملية متقدمة في بناء تطبيقات مؤسسية متكاملة وسريعة تلبي احتياجات إدارة الأعمال بدقة فائقة، مع دعم كامل للغتين العربية والإنجليزية (RTL & LTR) بأعلى معايير تجربة المستخدم.'
                  : 'Specialized in crafting modern web solutions for complex business workflows, multi-tenant architectures, and real-time operational analytics with seamless Arabic RTL and English LTR UX.'}
              </p>
            </div>
          </FadeInWhenVisible>

          {/* 4-Card Grid with Animated UI Previews (Borderless Flat Cards) */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Capability Card 1: CRM & ERP */}
            <StaggerItem className="h-full">
              <motion.div
                whileHover={{ y: -5, transition: { duration: 0.2, ease: 'easeOut' } }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor={isDark ? 'rgba(240, 82, 70, 0.14)' : 'transparent'}
                  className={`group p-6 sm:p-7 lg:p-8 flex flex-col justify-between transition-colors duration-200 border-0 h-full rounded-none ${
                    isDark
                      ? 'bg-[#121217] hover:bg-[#191922]'
                      : 'bg-[#f2e9d6] hover:bg-[#ebe0c8]'
                  }`}
                  data-name="CRM & ERP Systems"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <p className="font-mono text-[#f05246] text-[15px] font-bold">
                        01
                      </p>
                      <span className={`text-[11px] font-mono px-3 py-1 rounded-none font-semibold ${
                        isDark ? 'bg-black/45 text-white' : 'bg-[#FAF4E6] text-[#f05246]'
                      }`}>
                        {isAr ? 'أنظمة مؤسسية' : 'CRM / ERP'}
                      </span>
                    </div>

                    <CrmErpIllustration isDark={isDark} isAr={isAr} />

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
                        isDark ? 'text-[#b8b8b2]' : 'text-[#4e4a42]'
                      }`}
                    >
                      {isAr
                        ? 'تطوير أنظمة متخصصة لإدارة علاقات العملاء (CRM)، ومتابعة المبيعات، الفواتير، المخزون، ودورات العمل المؤتمتة لدعم كفاءة المؤسسات والشركات.'
                        : 'End-to-end customer relationship management (CRM), sales pipelines, automated invoicing, inventory tracking, and enterprise resource planning (ERP).'}
                    </p>
                  </div>
                  <p className={`${isAr ? 'font-cairo' : 'font-mono'} text-[#f05246] text-[11px] sm:text-[12px] uppercase tracking-wider mt-6 font-semibold`}>
                    {isAr ? 'React • TypeScript • أتمتة الأعمال • SQL' : 'REACT / TYPESCRIPT / WORKFLOWS / SQL'}
                  </p>
                </SpotlightCard>
              </motion.div>
            </StaggerItem>

            {/* Capability Card 2: SaaS Platforms */}
            <StaggerItem className="h-full">
              <motion.div
                whileHover={{ y: -5, transition: { duration: 0.2, ease: 'easeOut' } }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor={isDark ? 'rgba(240, 82, 70, 0.14)' : 'transparent'}
                  className={`group p-6 sm:p-7 lg:p-8 flex flex-col justify-between transition-colors duration-200 border-0 h-full rounded-none ${
                    isDark
                      ? 'bg-[#121217] hover:bg-[#191922]'
                      : 'bg-[#f2e9d6] hover:bg-[#ebe0c8]'
                  }`}
                  data-name="SaaS Platforms"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <p className="font-mono text-[#f05246] text-[15px] font-bold">
                        02
                      </p>
                      <span className={`text-[11px] font-mono px-3 py-1 rounded-none font-semibold ${
                        isDark ? 'bg-black/45 text-white' : 'bg-[#FAF4E6] text-[#f05246]'
                      }`}>
                        {isAr ? 'منصات سحابية' : 'SAAS PLATFORMS'}
                      </span>
                    </div>

                    <SaasPlatformIllustration isDark={isDark} isAr={isAr} />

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
                        isDark ? 'text-[#b8b8b2]' : 'text-[#4e4a42]'
                      }`}
                    >
                      {isAr
                        ? 'بناء منصات برمجيات كخدمة سحابية تدعم الاشتراكات، الحسابات والفرق المتعددة (Multi-tenant)، المصادقة الآمنة، وبوابات الدفع الإلكتروني بأعلى أداء.'
                        : 'Scalable multi-tenant SaaS platforms, subscription tiers, secure authentication, team access control, and payment gateway integrations.'}
                    </p>
                  </div>
                  <p className={`${isAr ? 'font-cairo' : 'font-mono'} text-[#f05246] text-[11px] sm:text-[12px] uppercase tracking-wider mt-6 font-semibold`}>
                    {isAr ? 'Next.js • مصادقة آمنة • اشتراكات • APIs' : 'NEXT.JS / AUTH / SUBSCRIPTIONS / APIS'}
                  </p>
                </SpotlightCard>
              </motion.div>
            </StaggerItem>

            {/* Capability Card 3: Dashboards */}
            <StaggerItem className="h-full">
              <motion.div
                whileHover={{ y: -5, transition: { duration: 0.2, ease: 'easeOut' } }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor={isDark ? 'rgba(240, 82, 70, 0.14)' : 'transparent'}
                  className={`group p-6 sm:p-7 lg:p-8 flex flex-col justify-between transition-colors duration-200 border-0 h-full rounded-none ${
                    isDark
                      ? 'bg-[#121217] hover:bg-[#191922]'
                      : 'bg-[#f2e9d6] hover:bg-[#ebe0c8]'
                  }`}
                  data-name="Interactive Dashboards"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <p className="font-mono text-[#f05246] text-[15px] font-bold">
                        03
                      </p>
                      <span className={`text-[11px] font-mono px-3 py-1 rounded-none font-semibold ${
                        isDark ? 'bg-black/45 text-white' : 'bg-[#FAF4E6] text-[#f05246]'
                      }`}>
                        {isAr ? 'لوحات تحكم' : 'DASHBOARDS'}
                      </span>
                    </div>

                    <DashboardIllustration isDark={isDark} isAr={isAr} />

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
                        isDark ? 'text-[#b8b8b2]' : 'text-[#4e4a42]'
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
                whileHover={{ y: -5, transition: { duration: 0.2, ease: 'easeOut' } }}
                className="h-full"
              >
                <SpotlightCard
                  spotlightColor={isDark ? 'rgba(240, 82, 70, 0.14)' : 'transparent'}
                  className={`group p-6 sm:p-7 lg:p-8 flex flex-col justify-between transition-colors duration-200 border-0 h-full rounded-none ${
                    isDark
                      ? 'bg-[#121217] hover:bg-[#191922]'
                      : 'bg-[#f2e9d6] hover:bg-[#ebe0c8]'
                  }`}
                  data-name="Bilingual RTL & LTR"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <p className="font-mono text-[#f05246] text-[15px] font-bold">
                        04
                      </p>
                      <span className={`text-[11px] font-mono px-3 py-1 rounded-none font-semibold ${
                        isDark ? 'bg-black/45 text-white' : 'bg-[#FAF4E6] text-[#f05246]'
                      }`}>
                        {isAr ? 'ثنائي اللغة' : 'BILINGUAL (RTL & LTR)'}
                      </span>
                    </div>

                    <BilingualRtlLtrIllustration isDark={isDark} isAr={isAr} />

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
                        isDark ? 'text-[#b8b8b2]' : 'text-[#4e4a42]'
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

        </section>

        <LightSectionDivider visible={!isDark} />

        {/* ---------------------------------------------------------------- */}
        {/* SECTION 04: SELECTED WORK (GSAP Horizontal Moving Projects)      */}
        {/* ---------------------------------------------------------------- */}
        <GsapProjectsSection
          sectionId="selected-work"
          theme={theme}
          language={language}
          onOpenCaseStudy={onOpenCaseStudy}
          onNavigateToProjects={() => onNavigate('projects')}
        />

        <LightSectionDivider visible={!isDark} />

        {/* ---------------------------------------------------------------- */}
        {/* SECTION 05: ABOUT ME & COMPANIES SHOWCASE (Main Area)            */}
        {/* ---------------------------------------------------------------- */}
        <AboutShowcaseSection isDark={isDark} isAr={isAr} />

        <LightSectionDivider visible={!isDark} />

        {/* ---------------------------------------------------------------- */}
        {/* ANIMATED VISUAL BRIDGE: REAL SITE SNAPSHOTS TO LET'S TALK        */}
        {/* ---------------------------------------------------------------- */}
        <ShowcaseBridgeSection
          sectionId="showcase-bridge"
          theme={theme}
          language={language}
          onSelectPlanAndScroll={(planId) => scrollToContactSection(planId)}
        />

        <LightSectionDivider visible={!isDark} />

        {/* ---------------------------------------------------------------- */}
        {/* SECTION 06: LET'S TALK TOGETHER + PRICING & CONTACT BRIEF        */}
        {/* ---------------------------------------------------------------- */}
        <HomeContactSection
          theme={theme}
          language={language}
          selectedPlanId={selectedPlanId}
          onSelectPlan={handlePlanChange}
        />

        <LightSectionDivider visible={!isDark} />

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
