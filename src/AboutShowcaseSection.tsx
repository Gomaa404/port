import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { Download, FileText } from 'lucide-react';
import { SiVodafone } from 'react-icons/si';
import {
  PERSONAL_INFO,
  COMPANY_LOGOS,
  CompanyLogoItem,
} from './portfolioData';
import { FadeInWhenVisible } from './motionUtils';
import { BrushUnderline, SectionEyebrow } from './components/SectionHeading';

interface AboutShowcaseSectionProps {
  isDark: boolean;
  isAr: boolean;
}

const CompanyTileLogo: React.FC<{
  item: CompanyLogoItem;
  isDark: boolean;
}> = ({ item }) => {
  if (item.logoUrl) {
    return (
      <img
        src={item.logoUrl}
        alt={item.nameEn}
        loading="lazy"
        className="max-h-12 sm:max-h-[54px] max-w-[84%] object-contain select-none pointer-events-none"
      />
    );
  }

  switch (item.id) {
    case 'vodafone':
      return (
        <div className="flex items-center gap-2 select-none">
          <SiVodafone size={24} className="shrink-0" />
          <span className="font-sans font-bold text-[15px] sm:text-[16px] tracking-tight">
            vodafone
          </span>
        </div>
      );
    default:
      return (
        <div className="flex items-center gap-1.5 select-none">
          <span className="font-dot text-[20px] leading-none tracking-tight">
            AG
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#f05246] -mt-2" />
        </div>
      );
  }
};

export const AboutShowcaseSection: React.FC<AboutShowcaseSectionProps> = ({
  isDark,
  isAr,
}) => {
  const clipId = useId().replace(/:/g, '');
  const strokeColor = isDark ? '#ffffff' : '#161619';

  return (
    <section
      id="about-preview"
      className="w-full px-5 sm:px-10 md:px-[72px] lg:px-20 xl:px-24 py-12 sm:py-20 lg:py-24"
      data-node-id="17:18"
      data-name="Frontend philosophy"
    >
      <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
        {/* Portrait Column: Right side in RTL (order-1), Right side in LTR (lg:order-2) */}
        <div
          className={`relative shrink-0 mx-auto lg:mx-0 w-full max-w-[295px] min-[400px]:max-w-[325px] sm:max-w-[420px] lg:max-w-[460px] flex items-center justify-center select-none ${
            isAr ? 'order-1 lg:order-1' : 'order-1 lg:order-2'
          }`}
        >
          <motion.div
            initial={{ opacity: 0, y: 44 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full flex items-center justify-center"
          >
            <svg
              viewBox="0 0 520 450"
              className="w-full h-auto overflow-visible translate-x-[6%] sm:translate-x-0"
              role="img"
              aria-label={isAr ? PERSONAL_INFO.name : PERSONAL_INFO.nameEn}
            >
              <defs>
                {/* Clips bottom/sides cleanly to tilted shape while allowing head & shoulders to pop out above */}
                <clipPath id={`about-cutout-${clipId}`}>
                  <path d="M 30 -80 H 435 L 404 342 Q 408 374 376 377 L 114 405 Q 82 408 77 376 L 58 156 Z" />
                </clipPath>
              </defs>

              {/* Tilted Rounded Polygon Backdrop in Signature Coral (#f05246) */}
              <path
                d="M 86 121 L 344 75 Q 376 69 380 101 L 404 342 Q 408 374 376 377 L 114 405 Q 82 408 77 376 L 58 156 Q 54 126 86 121 Z"
                fill="#f05246"
              />

              {/* Portrait Cutout Popping Above Polygon Top */}
              <image
                href={PERSONAL_INFO.heroAvatar}
                x="42"
                y="42"
                width="382"
                height="417"
                preserveAspectRatio="xMidYMid slice"
                clipPath={`url(#about-cutout-${clipId})`}
              />

              {/* 3 Editorial Ink Burst Strokes */}
              <motion.path
                d="M 126 52 L 100 24"
                stroke={strokeColor}
                strokeWidth="5.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: 0.25 }}
              />
              <motion.path
                d="M 110 76 L 72 66"
                stroke={strokeColor}
                strokeWidth="5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: 0.33 }}
              />
              <motion.path
                d="M 118 100 L 84 106"
                stroke={strokeColor}
                strokeWidth="5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: 0.41 }}
              />
            </svg>

            {/* Tilted Editorial Stamp Badge Beside Shape */}
            <motion.div
              dir="ltr"
              initial={{ opacity: 0, scale: 0.85, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="hidden sm:flex flex-col items-start gap-1 absolute bottom-16 right-1 sm:right-2 pointer-events-none select-none"
            >
              {['MAKE', 'TECH', 'SIMPLE'].map((word) => (
                <span
                  key={word}
                  className={`relative inline-block px-1.5 font-sans font-black text-[13px] tracking-tight leading-none ${
                    isDark ? 'text-white' : 'text-[#161619]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[55%] bg-[#f05246]/35 -z-10"
                  />
                  {word}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Text & Companies Column: Left side in RTL (order-2), Left side in LTR (lg:order-1) */}
        <div
          className={`flex-1 max-w-[640px] w-full ${
            isAr ? 'order-2 lg:order-2' : 'order-2 lg:order-1'
          }`}
        >
          <FadeInWhenVisible yOffset={24}>
            {/* Eyebrow */}
            <div data-node-id="17:42">
              <SectionEyebrow
                label={isAr ? '05 / نبذة عني' : '05 / ABOUT ME'}
                isDark={isDark}
                isAr={isAr}
                className="mb-4"
              />
            </div>

            {/* Bold Title with Coral Brush Underline */}
            <h3
              className={`${
                isAr ? 'font-cairo font-black' : 'font-sans font-black'
              } text-[32px] sm:text-[48px] lg:text-[54px] leading-[1.12] tracking-tight mb-5 ${
                isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
              }`}
              data-node-id="17:43"
            >
              {isAr ? (
                <>
                  مين{' '}
                  <span className="relative inline-block pb-1">
                    <span className="relative z-10 text-[#f05246]">عبدالله؟</span>
                    <BrushUnderline thick />
                  </span>
                </>
              ) : (
                <>
                  WHO IS{' '}
                  <span className="relative inline-block pb-1">
                    <span className="relative z-10 text-[#f05246]">ABDALLAH?</span>
                    <BrushUnderline thick />
                  </span>
                </>
              )}
            </h3>

            {/* Bio Paragraph */}
            <p
              className={`${
                isAr ? 'font-cairo' : 'font-sans'
              } text-[16px] sm:text-[18px] leading-[1.7] mb-6 ${
                isDark ? 'text-[#c9c8c2]' : 'text-[#3c3832]'
              }`}
              data-node-id="17:44"
            >
              {isAr
                ? 'عبدالله محمد جمعة هو مطور واجهات أمامية (Frontend Developer) بخبرة عملية في بناء أنظمة CRM و ERP ومنصات SaaS. طول سنين شغله كان تركيزه ياخد المتطلبات المعقدة ويحوّلها لمنتجات ويب بسيطة، سريعة، وسهلة الاستخدام.'
                : 'Abdallah Mohamed Gomaa is a Frontend Developer experienced in building CRM & ERP systems and SaaS platforms. His focus is taking complex business requirements and turning them into clean, fast, intuitive web experiences.'}
            </p>

            {/* Dedicated CV Download Action */}
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <a
                href={PERSONAL_INFO.cvUrl}
                download="Abdallah_Mohamedgomaa_CV.pdf"
                aria-label={isAr ? 'تحميل السيرة الذاتية (CV)' : 'Download CV (PDF)'}
                title={isAr ? 'تحميل السيرة الذاتية (CV)' : 'Download CV (PDF)'}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 h-[50px] sm:h-[54px] px-6 sm:px-7 rounded-none bg-[#f05246] hover:bg-[#dc4438] text-white border border-transparent active:border-white active:ring-2 active:ring-white shadow-none transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f05246]"
              >
                <FileText size={18} className="text-white shrink-0" aria-hidden="true" />
                <span
                  className={`${
                    isAr ? 'font-cairo font-extrabold' : 'font-mono font-bold'
                  } text-[14px] sm:text-[15px]`}
                >
                  {isAr ? 'السيرة الذاتية (CV)' : 'Download CV (PDF)'}
                </span>
                <Download
                  size={16}
                  strokeWidth={2.4}
                  aria-hidden="true"
                  className="text-white transition-transform duration-200 group-hover:translate-y-0.5 shrink-0"
                />
              </a>
            </div>

            {/* Thin Horizontal Divider */}
            <div
              className={`h-px w-full mb-7 ${
                isDark ? 'bg-white/15' : 'bg-[#161619]/10'
              }`}
            />

            {/* Companies Subheading & Sub-caption */}
            <div className="mb-5">
              <h4
                className={`${
                  isAr ? 'font-cairo font-bold' : 'font-sans font-bold'
                } text-[19px] sm:text-[22px] leading-snug mb-1.5 ${
                  isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
                }`}
              >
                {isAr
                  ? 'شركات وفرق عمل عملت وتدربت معها'
                  : "Companies & Teams I've Worked & Trained With"}
              </h4>
              <p
                className={`${
                  isAr ? 'font-cairo' : 'font-sans'
                } text-[14px] sm:text-[15px] ${
                  isDark ? 'text-[#b8b8b2]' : 'text-[#4e4a42]'
                }`}
              >
                {isAr
                  ? 'شاركت معهم في تطوير مشاريع وأنظمة حقيقية، والتدريب العملي مع فرق برمجية.'
                  : 'Collaborated on real production web systems and hands-on engineering training.'}
              </p>
            </div>

            {/* Official Company Logos Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {COMPANY_LOGOS.map((company) => (
                <div
                  key={company.id}
                  title={`${isAr ? company.nameAr : company.nameEn} — ${
                    isAr ? company.roleAr : company.roleEn
                  }`}
                  className={`h-[72px] sm:h-[78px] px-4 flex items-center justify-center rounded-none transition-transform duration-200 hover:-translate-y-0.5 ${company.bgClass} ${company.textClass}`}
                >
                  <CompanyTileLogo item={company} isDark={isDark} />
                </div>
              ))}
            </div>
          </FadeInWhenVisible>
        </div>
      </div>
    </section>
  );
};

export default AboutShowcaseSection;
