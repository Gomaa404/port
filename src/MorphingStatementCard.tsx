import React, { useState, useEffect, useRef, useCallback } from 'react';
import { TiltCard, SpotlightCard } from './motionUtils';

interface RoleItem {
  id: string;
  topEn: string;
  bottomEn: string;
  topAr: string;
  bottomAr: string;
  tagEn: string;
  tagAr: string;
  indexTagEn: string;
  indexTagAr: string;
}

const ROLES: RoleItem[] = [
  {
    id: 'fullstack',
    topEn: 'FULL',
    bottomEn: 'STACK.',
    topAr: 'مطور',
    bottomAr: 'شامل.',
    tagEn: '01 // FULL STACK PLATFORMS',
    tagAr: '٠١ // تطوير شامل والأنظمة السحابية',
    indexTagEn: '01 / 03',
    indexTagAr: '٠١ / ٠٣',
  },
  {
    id: 'uiux',
    topEn: 'UI /',
    bottomEn: 'UX.',
    topAr: 'تصميم',
    bottomAr: 'واجهات.',
    tagEn: '02 // PRODUCT DESIGN & UX',
    tagAr: '٠٢ // تصميم الأنظمة وتجربة المستخدم',
    indexTagEn: '02 / 03',
    indexTagAr: '٠٢ / ٠٣',
  },
  {
    id: 'frontend',
    topEn: 'FRONT',
    bottomEn: 'END.',
    topAr: 'واجهات',
    bottomAr: 'أمامية.',
    tagEn: '03 // FRONTEND ARCHITECTURE',
    tagAr: '٠٣ // معمارية الواجهات وتطوير الويب',
    indexTagEn: '03 / 03',
    indexTagAr: '٠٣ / ٠٣',
  },
];

const EN_GLYPHS = ['#', '$', '%', '&', '@', '0', '1', '7', '<', '>', '/', '_', '*', '!', 'X', 'Z', '9', 'Q'];
const AR_GLYPHS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '٪', '٭', 'ـ', '×', '؛', '؟'];

function scrambleString(target: string, progress: number, isAr: boolean): string {
  const targetChars = Array.from(target);
  const glyphs = isAr ? AR_GLYPHS : EN_GLYPHS;
  return targetChars
    .map((char, idx) => {
      if (char === ' ' || char === '.' || char === '/') {
        return char;
      }
      const resolveThreshold = (idx + 1) / (targetChars.length + 1);
      if (progress >= resolveThreshold) {
        return char;
      }
      return glyphs[Math.floor(Math.random() * glyphs.length)];
    })
    .join('');
}

// 26 Continuous Dense Code Lines for English Mode
const EN_DENSE_LINES = [
  'const [runtime, setRuntime] = useState<AppEngine>("strict"); const cluster = await initCluster();',
  'import { motion, AnimatePresence } from "framer-motion"; export const DesignTokens = { radius: 16 };',
  'SELECT users.id, projects.title, metrics.performance FROM portfolio_db WHERE role = "FULL_STACK";',
  'export async function hydrateDOM(root: HTMLElement): Promise<void> { await reconcileTree(fiber); }',
  'const theme = { brand: "#f05246", dark: "#060608", neon: "#ff6b35" }; applyCSSVariables(theme);',
  'function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader { ... }',
  'git commit -m "feat(core): fullstack performance engine v4.0" && git push origin production',
  'export const apiRouter = createRouter().query("getExperience", { resolve: ({ ctx }) => ctx.db });',
  'HTTP/2 200 OK · Content-Type: application/json · Cache-Control: max-age=31536000 · TTFB: 14ms',
  'interface SystemArchitect { name: "Abdallah Gomaa"; experience: "Vodafone & Mrooj"; status: "Active"; }',
  'docker run -d --name abdallah-engine -p 3000:3000 node:20-alpine npm run start:cluster',
  'const springPhysics = { stiffness: 420, damping: 28, mass: 0.8, precision: 0.001 };',
  'const auth = verifyJWT(bearerToken, process.env.SECRET_KEY); if (!auth) throw new Unauthorized();',
  'type TechStack = "React" | "TypeScript" | "Next.js" | "Node.js" | "PostgreSQL" | "Tailwind";',
  'const layoutEngine = computeBentoGrid({ columns: 12, gutter: 16, responsiveness: "auto" });',
  'kubectl scale deployment production-api --replicas=8 --namespace=core-cluster',
  'export const microInteractions = { hover: { scale: 1.04 }, tap: { scale: 0.98 } };',
  'const redis = new Redis({ host: "cache.cluster.internal", port: 6379, tls: true });',
  'export default function FullStackApp({ children }: PropsWithChildren) { return <App>{children}</App>; }',
  'const canvas = document.querySelector("#gl-canvas"); const engine = new PixelEngine(canvas);',
  'const [activeRole, setActiveRole] = useState<"FULL_STACK" | "UI_UX" | "FRONT_END">("FULL_STACK");',
  'const token = generateSessionToken({ uid: "AG_LEAD", role: "FULL_STACK_ARCHITECT" });',
  'export const metadata = { title: "Abdallah Gomaa // Full Stack UI/UX", author: "Abdallah Gomaa" };',
  'system.metrics.observe({ memoryUsage: "42MB", uptime: "99.99%", latencyP99: "3.8ms" });',
  'const figmaTokens = { colors: { brand: "#f05246" }, typography: "font-dot", spacing: 8 };',
  'console.info("[HMR]: 3420 modules compiled and transformed successfully in 380ms");',
];

// 26 Continuous Dense Engineering Lines for Arabic Mode
const AR_DENSE_LINES = [
  '// تطوير منصات سحابية وقواعد بيانات فائقة السرعة مع Prisma و PostgreSQL الحديثة',
  'const [الحالة, تعيين_الحالة] = useState("إنتاج_نشط"); // معمارية الأنظمة المؤسسية',
  '// بناء واجهات تفاعلية تدعم تجربة المستخدم العربية بالكامل RTL بنسبة 100%',
  'export const معمارية_الواجهات = { محرك_الأداء: "React 19", التجاوب: "فوري", الكفاءة: "عالية" };',
  '// أتمتة العمليات ومزامنة البيانات اللحظية لأنظمة إدارة المؤسسات والشركات CRM',
  'const نظام_التصميم = { الهوية: "#f05246", الخطوط: "Cairo", الأيقونات: "Lucide", الدقة: "بكسل" };',
  '// سرعة استجابة فائقة وتحميل أولي للبيانات في أقل من 14ms عبر تقنيات Next.js',
  'function فحص_الأمان(المستخدم: صلاحيات): نتيجة { return اعتماد_الوصول(مؤسسي); }',
  '// هندسة لوحات تحكم متقدمة مع رسوم بيانية حية ومؤشرات أداء رقمية لحظية',
  'const مسيرة_العمل = ["فودافون", "شركة مروج", "أكاديمية روت", "مشاريع دولية مستقلة"];',
  '// معايير قياسية صارمة للأداء وخلو الأكواد من الأخطاء مع تغطية شاملة للاختبارات',
  'const إعدادات_الحركة = { المرونة: 420, التخميد: 28, الكتلة: 0.8, الإطارات: 60 };',
  '// تكامل سلس مع بوابات الدفع الإلكتروني والخدمات المصرفية والسحابية الآمنة',
  'type حزمة_المهارات = "رياكت" | "تايب_سكريبت" | "نيكست" | "أنظمة_تصميم" | "تطوير_شامل";',
  '// توطين دقيق ومتطابق للهوية البصرية وتوافق تام مع كافة مقاسات الشاشات والأجهزة',
  'نشر_الأنظمة({ النطاق: "الإنتاج_الرسمي", الحالة: "مستقر_ونشط", زمن_الاستجابة: "ممتاز" });',
  '// واجهات مستخدم مدروسة تعتمد أفضل الممارسات العالمية في التصميم والتفاعل الرقمي',
  'const الذاكرة_المؤقتة = new Redis({ المضيف: "سحابي_محلي", التشفير: true });',
  '// بناء تجارب ويب استثنائية تجمع بين جمال التصميم وقوة الأداء البرمجي',
  'canvas.تهيئة_المحرك({ الدقة: "عالية", التفاعل: "فوري", الشفافية: "مدعومة" });',
  'const [الدور_الحالي] = useState("مهندس_واجهات_أمامية_ومطور_شامل");',
  '// تحسين مؤشرات محركات البحث SEO وسرعة التحميل بأعلى تقييمات Lighthouse',
  'export const بيانات_المطور = { الاسم: "عبدالله محمد جمعة", التخصص: "واجهات وتطوير شامل" };',
  'مراقبة_الأداء({ استخدام_الذاكرة: "38MB", الكفاءة: "99.9%", زمن_التحميل: "فوري" });',
  '// دعم كامل لكافة واجهات برمجة التطبيقات الحديثة REST APIs و GraphQL',
  'console.info("[النظام]: تم بناء وتحديث المنظومة البرمجية بنجاح تام وسرعة قياسية");',
];

interface MorphingStatementCardProps {
  isAr?: boolean;
  isDark?: boolean;
}

export const MorphingStatementCard: React.FC<MorphingStatementCardProps> = ({
  isAr = false,
  isDark = true,
}) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const currentRole = ROLES[roleIndex];

  const targetTop = isAr ? currentRole.topAr : currentRole.topEn;
  const targetBottom = isAr ? currentRole.bottomAr : currentRole.bottomEn;

  const [displayTop, setDisplayTop] = useState(targetTop);
  const [displayBottom, setDisplayBottom] = useState(targetBottom);
  const [isSettled, setIsSettled] = useState(true);

  const autoCycleTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const scrambleAnimRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const currentRoleRef = useRef(roleIndex);
  currentRoleRef.current = roleIndex;

  // Run letter scramble that progressively freezes & settles into the target role
  const startScrambleTransition = useCallback(
    (targetIdx: number) => {
      if (scrambleAnimRef.current) {
        clearInterval(scrambleAnimRef.current);
        scrambleAnimRef.current = null;
      }

      setIsSettled(false);
      setRoleIndex(targetIdx);

      const targetRole = ROLES[targetIdx];
      const nextTop = isAr ? targetRole.topAr : targetRole.topEn;
      const nextBottom = isAr ? targetRole.bottomAr : targetRole.bottomEn;

      const totalSteps = 16;
      let step = 0;

      scrambleAnimRef.current = setInterval(() => {
        step++;
        const progress = step / totalSteps;

        setDisplayTop(scrambleString(nextTop, progress, isAr));
        setDisplayBottom(scrambleString(nextBottom, progress, isAr));

        // Settle and lock cleanly into the role
        if (step >= totalSteps) {
          if (scrambleAnimRef.current) {
            clearInterval(scrambleAnimRef.current);
            scrambleAnimRef.current = null;
          }
          setDisplayTop(nextTop);
          setDisplayBottom(nextBottom);
          setIsSettled(true);
        }
      }, 32);
    },
    [isAr]
  );

  // Sync on language change
  useEffect(() => {
    setDisplayTop(isAr ? currentRole.topAr : currentRole.topEn);
    setDisplayBottom(isAr ? currentRole.bottomAr : currentRole.bottomEn);
    setIsSettled(true);
  }, [isAr, currentRole.topAr, currentRole.topEn, currentRole.bottomAr, currentRole.bottomEn]);

  // Next role trigger
  const goToNextRole = useCallback(() => {
    const nextIdx = (currentRoleRef.current + 1) % ROLES.length;
    startScrambleTransition(nextIdx);
  }, [startScrambleTransition]);

  // 5-Second Automatic Cycle (5000ms)
  const resetAutoTimer = useCallback(() => {
    if (autoCycleTimerRef.current) {
      clearInterval(autoCycleTimerRef.current);
    }
    autoCycleTimerRef.current = setInterval(() => {
      goToNextRole();
    }, 5000);
  }, [goToNextRole]);

  useEffect(() => {
    resetAutoTimer();
    return () => {
      if (autoCycleTimerRef.current) clearInterval(autoCycleTimerRef.current);
      if (scrambleAnimRef.current) clearInterval(scrambleAnimRef.current);
    };
  }, [resetAutoTimer]);

  // Click on card: instantly scramble & settle on next role, and reset the 5s timer
  const handleCardClick = () => {
    goToNextRole();
    resetAutoTimer();
  };

  const denseLines = isAr ? AR_DENSE_LINES : EN_DENSE_LINES;

  return (
    <TiltCard
      className={`w-full sm:w-[420px] lg:w-[460px] xl:w-[480px] h-[440px] sm:h-[480px] lg:h-[500px] shrink-0 overflow-hidden transition-all duration-300 rounded-3xl select-none ${
        isDark
          ? 'shadow-2xl hover:shadow-[0_20px_60px_rgba(240,82,70,0.22)]'
          : 'shadow-md border border-neutral-200 hover:shadow-lg'
      }`}
    >
      <SpotlightCard
        spotlightColor={isDark ? 'rgba(240, 82, 70, 0.28)' : 'transparent'}
        className={`w-full h-full p-0 flex flex-col justify-center items-center relative cursor-pointer group overflow-hidden ${
          isDark ? 'bg-[#060608]' : 'bg-white'
        }`}
      >
        <div
          onClick={handleCardClick}
          className="w-full h-full flex flex-col justify-center items-center relative"
        >
          {/* ============================================================== */}
          {/* LAYER 1: DENSE CONTINUOUS CODE STREAMS (No Line Height Gaps)  */}
          {/* Alternating Left & Right marquee rows moving endlessly         */}
          {/* ============================================================== */}
          <div
            className={`absolute inset-0 overflow-hidden pointer-events-none z-0 flex flex-col justify-between py-0 select-none ${
              isDark ? 'opacity-40' : 'opacity-25'
            }`}
          >
            {denseLines.map((line, rIdx) => {
              const isEven = rIdx % 2 === 0;
              const animClass = isEven ? 'animate-code-left' : 'animate-code-right';
              const duration = 20 + (rIdx % 6) * 4;
              const content = `${line}    ///    ${line}    ///    `;

              return (
                <div
                  key={rIdx}
                  className="w-full overflow-hidden flex items-center whitespace-nowrap leading-none my-0 py-0 h-[18px] sm:h-[19px]"
                  style={{
                    maskImage:
                      'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
                    WebkitMaskImage:
                      'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
                  }}
                >
                  <div
                    className={`${animClass} flex items-center whitespace-nowrap`}
                    style={{
                      animationDuration: `${duration}s`,
                    }}
                  >
                    <span
                      className={`${
                        isAr ? 'font-cairo' : 'font-mono'
                      } text-[10.5px] sm:text-[11.5px] tracking-tight ${
                        isDark ? 'text-zinc-500' : 'text-neutral-500'
                      } pr-4`}
                    >
                      {content}
                    </span>
                    <span
                      className={`${
                        isAr ? 'font-cairo' : 'font-mono'
                      } text-[10.5px] sm:text-[11.5px] tracking-tight ${
                        isDark ? 'text-zinc-500' : 'text-neutral-500'
                      } pr-4`}
                    >
                      {content}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ============================================================== */}
          {/* LAYER 2: RADIAL VIGNETTE (Focuses attention on center island)  */}
          {/* ============================================================== */}
          <div
            className={`absolute inset-0 pointer-events-none z-10 ${
              isDark
                ? 'bg-radial from-transparent via-[#060608]/60 to-[#060608]/90'
                : 'bg-radial from-transparent via-white/50 to-white/90'
            }`}
          />

          {/* ============================================================== */}
          {/* LAYER 3: CENTER FLOATING CONSOLE BOX                           */}
          {/* Characters freeze & settle into RED on 3s cycle or user click  */}
          {/* ============================================================== */}
          <div className="relative z-20 flex flex-col items-center justify-center text-center px-4 w-full max-w-[340px] sm:max-w-[380px]">
            {/* Ambient Neon Red Glow: ONLY in Dark Mode */}
            {isDark && (
              <div className="absolute -inset-6 bg-[#f05246]/20 rounded-3xl blur-2xl pointer-events-none transition-all duration-700" />
            )}

            {/* Inner Glass Card */}
            <div
              className={`relative w-full rounded-2xl px-6 py-6 sm:px-8 sm:py-7 transition-all duration-300 group-hover:scale-[1.02] active:scale-[0.98] ${
                isDark
                  ? 'bg-[#09090c]/92 backdrop-blur-xl shadow-[0_0_60px_rgba(0,0,0,0.9)] border border-white/10'
                  : 'bg-white/95 backdrop-blur-md shadow-lg border border-neutral-200'
              }`}
            >
              {/* Minimal Top Header: Status & Index */}
              <div className="flex items-center justify-between gap-2 mb-4 pb-1">
                <span
                  className={`${
                    isAr ? 'font-cairo' : 'font-mono'
                  } text-[11px] sm:text-[12px] uppercase tracking-widest ${
                    isDark ? 'text-zinc-400' : 'text-neutral-500'
                  } flex items-center gap-2`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full bg-[#f05246] ${
                      isSettled ? '' : 'animate-ping'
                    }`}
                  />
                  {isSettled
                    ? isAr
                      ? 'تم التثبيت'
                      : 'LOCKED'
                    : isAr
                    ? 'فك التشفير...'
                    : 'DECODING...'}
                </span>
                <span
                  className={`font-mono text-[11px] font-semibold tracking-wider ${
                    isDark ? 'text-zinc-500' : 'text-neutral-400'
                  }`}
                >
                  {isAr ? currentRole.indexTagAr : currentRole.indexTagEn}
                </span>
              </div>

              {/* Pixel Typography in Signature Orange-Red (#f05246) */}
              <div
                dir={isAr ? 'rtl' : 'ltr'}
                className={`${
                  isAr ? 'font-cairo font-black' : 'font-dot'
                } text-[50px] sm:text-[64px] lg:text-[72px] leading-[0.95] select-none my-3 tracking-tight text-[#f05246]`}
                style={{
                  textShadow: isDark
                    ? '0 0 24px rgba(240, 82, 70, 0.75), 0 0 50px rgba(240, 82, 70, 0.4)'
                    : 'none',
                }}
              >
                <p className="mb-0 tracking-tight whitespace-nowrap overflow-hidden text-ellipsis">
                  {displayTop}
                </p>
                <p className="mb-0 tracking-tight whitespace-nowrap overflow-hidden text-ellipsis">
                  {displayBottom}
                </p>
              </div>

              {/* Minimalist Subtitle Role Pill */}
              <div className="mt-5 pt-1 flex items-center justify-center">
                <span
                  className={`${
                    isAr ? 'font-cairo' : 'font-mono'
                  } text-[11px] sm:text-[12px] uppercase tracking-wider font-medium px-4 py-1.5 rounded-full transition-colors ${
                    isDark
                      ? 'text-zinc-300 bg-white/[0.05] group-hover:bg-[#f05246]/10 group-hover:text-[#f05246]'
                      : 'text-neutral-700 bg-neutral-100 border border-neutral-200 group-hover:bg-[#f05246]/10 group-hover:text-[#f05246]'
                  }`}
                >
                  {isAr ? currentRole.tagAr : currentRole.tagEn}
                </span>
              </div>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </TiltCard>
  );
};

export default MorphingStatementCard;
