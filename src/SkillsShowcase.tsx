import React from 'react';
import { BrushUnderline, SectionEyebrow } from './components/SectionHeading';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiVuedotjs,
  SiAngular,
  SiSvelte,
  SiTailwindcss,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiVite,
  SiWebpack,
  SiHtml5,
  SiCss,
  SiSass,
  SiBootstrap,
  SiFirebase,
  SiSupabase,
  SiAppwrite,
  SiPostgresql,
  SiMongodb,
  SiGraphql,
  SiPrisma,
  SiRedis,
  SiDocker,
  SiLinux,
  SiPython,
  SiGit,
  SiGithub,
  SiFigma,
  SiPostman,
  SiVercel,
  SiNpm,
  SiJira,
  SiCitrix,
} from 'react-icons/si';
import { TbBrandOffice } from 'react-icons/tb';

/* ========================================================================== */
/* CUSTOM ICON: Oracle Siebel CRM Iconic Badge                               */
/* ========================================================================== */
const SiebelIcon: React.FC<{ size?: number; className?: string; style?: React.CSSProperties }> = ({
  size = 24,
  className = '',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
  >
    <rect x="2" y="4.5" width="20" height="15" rx="7.5" stroke="currentColor" strokeWidth="2.2" />
    <path
      d="M14.5 9c-.7-.8-1.7-1.3-2.7-1.3-1.8 0-3.3 1.2-3.3 2.8 0 2.5 6.5 1.4 6.5 4 0 1.6-1.5 2.8-3.5 2.8-1.2 0-2.3-.5-3-1.3"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export interface SkillIconItem {
  name: string;
  color: string;
  Icon: React.ComponentType<{ className?: string; style?: React.CSSProperties; size?: number }>;
}

export const ROW_ONE_ICONS: SkillIconItem[] = [
  { name: 'React', color: '#00d8ff', Icon: SiReact },
  { name: 'Next.js', color: '#000000', Icon: SiNextdotjs },
  { name: 'TypeScript', color: '#3178C6', Icon: SiTypescript },
  { name: 'JavaScript', color: '#F7DF1E', Icon: SiJavascript },
  { name: 'Vue.js', color: '#4FC08D', Icon: SiVuedotjs },
  { name: 'Angular', color: '#DD0031', Icon: SiAngular },
  { name: 'Svelte', color: '#FF3E00', Icon: SiSvelte },
  { name: 'Tailwind CSS', color: '#06B6D4', Icon: SiTailwindcss },
  { name: 'Redux Toolkit', color: '#764ABC', Icon: SiRedux },
  { name: 'Vite', color: '#646CFF', Icon: SiVite },
  { name: 'Webpack', color: '#8DD6F9', Icon: SiWebpack },
  { name: 'HTML5', color: '#E34F26', Icon: SiHtml5 },
  { name: 'CSS3', color: '#1572B6', Icon: SiCss },
  { name: 'Sass / SCSS', color: '#CC6699', Icon: SiSass },
  { name: 'Bootstrap', color: '#7952B3', Icon: SiBootstrap },
  { name: 'Jira', color: '#0052CC', Icon: SiJira },
  { name: 'Siebel CRM', color: '#EA1B23', Icon: SiebelIcon },
  { name: 'Microsoft Office', color: '#D83B01', Icon: TbBrandOffice },
  { name: 'Citrix', color: '#ffffff', Icon: SiCitrix },
  { name: 'Postman', color: '#FF6C37', Icon: SiPostman },
];

export const ROW_TWO_ICONS: SkillIconItem[] = [
  { name: 'Node.js', color: '#5FA04E', Icon: SiNodedotjs },
  { name: 'Express.js', color: '#000000', Icon: SiExpress },
  { name: 'NestJS', color: '#E0234E', Icon: SiNestjs },
  { name: 'Python', color: '#3776AB', Icon: SiPython },
  { name: 'PostgreSQL', color: '#4169E1', Icon: SiPostgresql },
  { name: 'MongoDB', color: '#47A248', Icon: SiMongodb },
  { name: 'Redis', color: '#DC382D', Icon: SiRedis },
  { name: 'Prisma ORM', color: '#2D3748', Icon: SiPrisma },
  { name: 'GraphQL', color: '#E10098', Icon: SiGraphql },
  { name: 'Firebase', color: '#FFCA28', Icon: SiFirebase },
  { name: 'Supabase', color: '#3ECF8E', Icon: SiSupabase },
  { name: 'Appwrite', color: '#FD366E', Icon: SiAppwrite },
  { name: 'Docker', color: '#2496ED', Icon: SiDocker },
  { name: 'Linux', color: '#FCC624', Icon: SiLinux },
  { name: 'Git', color: '#F05032', Icon: SiGit },
  { name: 'GitHub', color: '#24292f', Icon: SiGithub },
  { name: 'Figma', color: '#F24E1E', Icon: SiFigma },
  { name: 'Vercel', color: '#000000', Icon: SiVercel },
  { name: 'NPM', color: '#CB3837', Icon: SiNpm },
  { name: 'Siebel CRM', color: '#EA1B23', Icon: SiebelIcon },
];

interface SkillsShowcaseProps {
  isDark?: boolean;
  isAr?: boolean;
  standalone?: boolean;
  sectionId?: string;
  eyebrowPrefix?: string;
}

export const SkillsShowcase: React.FC<SkillsShowcaseProps> = ({
  isDark = true,
  isAr = true,
  standalone = false,
  sectionId = 'tools',
  eyebrowPrefix = '02 / ',
}) => {
  const Wrapper = standalone ? 'section' : 'div';
  const wrapperClassName = standalone
    ? 'w-full px-5 sm:px-10 md:px-[72px] lg:px-20 xl:px-24 py-12 sm:py-18 lg:py-20'
    : 'w-full mt-16 sm:mt-20 pt-6';

  return (
    <Wrapper id={standalone ? sectionId : undefined} className={wrapperClassName}>
      {/* Unified Header */}
      <div className="mb-6 sm:mb-8">
        <SectionEyebrow
          label={`${standalone ? eyebrowPrefix : ''}${isAr ? 'الأدوات والتقنيات البرمجية' : 'TECH STACK & TOOLS'}`}
          isDark={isDark}
          isAr={isAr}
          className={standalone ? 'mb-3' : 'mb-0'}
        />
        {standalone && (
          <h2
            className={`${
              isAr ? 'font-cairo font-black' : 'font-sans font-black'
            } text-[28px] sm:text-[42px] lg:text-[48px] leading-[1.15] tracking-tight ${
              isDark ? 'text-[#f1f1ef]' : 'text-[#161619]'
            }`}
          >
            {isAr ? (
              <>
                الأدوات{' '}
                <span className="relative inline-block pb-1">
                  <span className="relative z-10 text-[#f05246]">والتقنيات</span>
                  <BrushUnderline />
                </span>
              </>
            ) : (
              <>
                Tech{' '}
                <span className="relative inline-block pb-1">
                  <span className="relative z-10 text-[#f05246]">Stack</span>
                  <BrushUnderline />
                </span>
              </>
            )}
          </h2>
        )}
      </div>

      {/* Infinite Marquee Track: ONLY ICONS in two seamless moving rows */}
      <div className="relative w-full overflow-hidden py-3 sm:py-4">
        {/* Soft edge fade gradients for seamless blending */}
        <div
          className={`pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 z-20 transition-colors ${
            isDark
              ? 'bg-gradient-to-r from-black via-black/85 to-transparent'
              : 'bg-gradient-to-r from-[#FAF4E6] via-[#FAF4E6]/85 to-transparent'
          }`}
        />
        <div
          className={`pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 z-20 transition-colors ${
            isDark
              ? 'bg-gradient-to-l from-black via-black/85 to-transparent'
              : 'bg-gradient-to-l from-[#FAF4E6] via-[#FAF4E6]/85 to-transparent'
          }`}
        />

        {/* Dual Marquee Rows */}
        <div className="skills-mask-fade w-full py-1 space-y-4 sm:space-y-5">
          {/* Row 1: Continuous slow glide to Left */}
          <div dir="ltr" className="flex py-2 select-none">
            <div className="animate-marquee-left flex items-center gap-4 sm:gap-5 py-1.5">
              {ROW_ONE_ICONS.concat(ROW_ONE_ICONS).map((item, index) => (
                <SkillIconTile
                  key={`r1-${item.name}-${index}`}
                  item={item}
                  isDark={isDark}
                />
              ))}
            </div>
          </div>

          {/* Row 2: Continuous slow glide to Right */}
          <div dir="ltr" className="flex py-2 select-none">
            <div className="animate-marquee-right flex items-center gap-4 sm:gap-5 py-1.5">
              {ROW_TWO_ICONS.concat(ROW_TWO_ICONS).map((item, index) => (
                <SkillIconTile
                  key={`r2-${item.name}-${index}`}
                  item={item}
                  isDark={isDark}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

/* ========================================================================== */
/* INDIVIDUAL ICON TILE: Pill Badge with Icon + Tech Name Beside It           */
/* ========================================================================== */
const SkillIconTile: React.FC<{
  item: SkillIconItem;
  isDark: boolean;
}> = ({ item, isDark }) => {
  const { name, color, Icon } = item;

  const iconColor =
    name === 'Next.js' || name === 'Vercel' || name === 'Express.js'
      ? isDark
        ? '#ffffff'
        : '#111111'
      : name === 'GitHub'
      ? isDark
        ? '#f0f6fc'
        : '#181818'
      : color;

  return (
    <div
      title={name}
      dir="ltr"
      className={`h-[50px] sm:h-[64px] px-4 sm:px-7 rounded-none border-0 flex items-center gap-2.5 sm:gap-3.5 shrink-0 transition-colors duration-200 select-none group cursor-default hover:scale-105 ${
        isDark
          ? 'bg-[#121217] hover:bg-[#1a1a22]'
          : 'bg-[#f2e9d6] hover:bg-[#ebe0c8]'
      }`}
    >
      <Icon
        size={26}
        style={{ color: iconColor }}
        className="shrink-0 transition-transform duration-300 group-hover:scale-110"
      />
      <span
        className={`font-mono text-[14px] sm:text-[15px] font-semibold tracking-tight whitespace-nowrap ${
          isDark ? 'text-[#f1f1ef] group-hover:text-white' : 'text-[#1c1a17] group-hover:text-black'
        }`}
      >
        {name}
      </span>
    </div>
  );
};

export default SkillsShowcase;
