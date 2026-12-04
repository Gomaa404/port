import React from 'react';
import { motion } from 'framer-motion';

interface IllustrationProps {
  isDark?: boolean;
  isAr?: boolean;
}

/**
 * 01. CRM & ERP Systems: Connected workflow pipeline with moving `#f05246` data packet
 * and live ledger fill metrics strictly matching the site palette.
 */
export const CrmErpIllustration: React.FC<IllustrationProps> = ({
  isDark = true,
  isAr = true,
}) => {
  const frameBg = isDark ? 'bg-[#09090d]' : 'bg-[#FAF4E6]';
  const nodeBg = isDark ? 'bg-[#17171f]' : 'bg-[#fffdf8]';
  const textMain = isDark ? 'text-[#f1f1ef]' : 'text-[#161619]';
  const textMuted = isDark ? 'text-[#9e9e98]' : 'text-[#5c574e]';
  const trackBg = isDark ? 'bg-white/10' : 'bg-[#161619]/10';

  const stages = isAr
    ? ['عميل', 'صفقة', 'فاتورة']
    : ['LEAD', 'DEAL', 'ERP'];

  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className={`relative w-full h-[138px] sm:h-[146px] ${frameBg} p-4 flex flex-col justify-between overflow-hidden mb-5 select-none`}
    >
      {/* Top status bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <motion.span
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-2 h-2 bg-[#f05246] inline-block"
          />
          <span className={`font-mono text-[10px] tracking-widest uppercase ${textMuted}`}>
            {isAr ? 'تدفق المبيعات والمخزون' : 'CRM · ERP WORKFLOW'}
          </span>
        </div>
        <span className="font-mono text-[10px] font-bold text-[#f05246]">
          SYNC
        </span>
      </div>

      {/* Connected 3-Node Pipeline with Moving Orange Pulse */}
      <div className="relative flex items-center justify-between gap-2 px-1">
        <div className={`absolute left-8 right-8 top-1/2 -translate-y-1/2 h-[2px] ${trackBg} overflow-hidden`}>
          <motion.div
            animate={{ x: ['-30%', '130%'] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-12 h-full bg-[#f05246]"
          />
        </div>

        {stages.map((label, idx) => (
          <motion.div
            key={label}
            animate={{
              y: [0, idx === 1 ? -3 : 0, 0],
            }}
            transition={{
              duration: 2.6,
              delay: idx * 0.45,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`relative z-10 ${nodeBg} px-3 py-2 flex items-center gap-2`}
          >
            <motion.span
              animate={{
                backgroundColor:
                  idx === 1
                    ? ['#f05246', '#ff6e62', '#f05246']
                    : ['rgba(240,82,70,0.35)', '#f05246', 'rgba(240,82,70,0.35)'],
              }}
              transition={{ duration: 2.6, delay: idx * 0.45, repeat: Infinity }}
              className="w-2 h-2 inline-block shrink-0"
            />
            <span
              className={`${
                isAr ? 'font-cairo font-bold text-[11px]' : 'font-mono font-bold text-[10px]'
              } ${textMain}`}
            >
              {label}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Bottom dual KPI capacity strips */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className={`h-[4px] w-full ${trackBg} overflow-hidden`}>
            <motion.div
              animate={{ width: ['52%', '88%', '64%', '52%'] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full bg-[#f05246]"
            />
          </div>
        </div>
        <div>
          <div className={`h-[4px] w-full ${trackBg} overflow-hidden`}>
            <motion.div
              animate={{ width: ['78%', '46%', '84%', '78%'] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className={`h-full ${isDark ? 'bg-white/70' : 'bg-[#161619]'}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * 02. SaaS Platforms: Multi-tenant modular cloud layers and animated API request stream.
 */
export const SaasPlatformIllustration: React.FC<IllustrationProps> = ({
  isDark = true,
  isAr = true,
}) => {
  const frameBg = isDark ? 'bg-[#09090d]' : 'bg-[#FAF4E6]';
  const layerBg = isDark ? 'bg-[#17171f]' : 'bg-[#fffdf8]';
  const textMain = isDark ? 'text-[#f1f1ef]' : 'text-[#161619]';
  const textMuted = isDark ? 'text-[#9e9e98]' : 'text-[#5c574e]';
  const trackBg = isDark ? 'bg-white/10' : 'bg-[#161619]/10';

  const tenants = isAr
    ? ['بوابة الإدارة', 'حسابات الفرق', 'بوابة الدفع']
    : ['TENANT CORE', 'AUTH & ROLES', 'BILLING API'];

  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className={`relative w-full h-[138px] sm:h-[146px] ${frameBg} p-4 flex flex-col justify-between overflow-hidden mb-5 select-none`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <motion.span
            animate={{ scale: [1, 1.35, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="w-2 h-2 bg-[#f05246] inline-block"
          />
          <span className={`font-mono text-[10px] tracking-widest uppercase ${textMuted}`}>
            {isAr ? 'بنية سحابية متعددة' : 'MULTI-TENANT CLOUD'}
          </span>
        </div>
        <span className="font-mono text-[10px] font-bold text-[#f05246]">
          99.9%
        </span>
      </div>

      {/* Left stacked layers + Right live API bars */}
      <div className="grid grid-cols-12 gap-3 items-end">
        <div className="col-span-8 flex flex-col gap-1.5">
          {tenants.map((item, idx) => (
            <motion.div
              key={item}
              animate={{ x: [0, idx === 1 ? 5 : 2, 0] }}
              transition={{
                duration: 3.2,
                delay: idx * 0.35,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`${layerBg} px-2.5 py-1.5 flex items-center justify-between`}
            >
              <span
                className={`${
                  isAr ? 'font-cairo font-semibold text-[11px]' : 'font-mono text-[10px] font-medium'
                } ${textMain}`}
              >
                {item}
              </span>
              <span
                className={`w-2 h-2 inline-block ${
                  idx === 0 ? 'bg-[#f05246]' : isDark ? 'bg-white/45' : 'bg-[#161619]/45'
                }`}
              />
            </motion.div>
          ))}
        </div>

        {/* Mini cloud throughput equalizer */}
        <div className={`col-span-4 ${layerBg} p-2.5 h-[84px] flex flex-col justify-between`}>
          <span className={`font-mono text-[9px] uppercase ${textMuted}`}>API</span>
          <div className="flex items-end justify-between gap-1 h-10">
            {[0.5, 0.9, 0.65, 1, 0.72].map((base, barIdx) => (
              <motion.div
                key={barIdx}
                animate={{
                  scaleY: [base * 0.55, base, base * 0.45, base * 0.9],
                }}
                transition={{
                  duration: 2.1,
                  delay: barIdx * 0.18,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{ originY: 1 }}
                className={`w-full h-full ${
                  barIdx === 1 || barIdx === 3
                    ? 'bg-[#f05246]'
                    : trackBg
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * 03. Interactive Dashboards: Live bar telemetry, SVG animated curve & sharp KPI blocks.
 */
export const DashboardIllustration: React.FC<IllustrationProps> = ({
  isDark = true,
  isAr = true,
}) => {
  const frameBg = isDark ? 'bg-[#09090d]' : 'bg-[#FAF4E6]';
  const tileBg = isDark ? 'bg-[#17171f]' : 'bg-[#fffdf8]';
  const textMain = isDark ? 'text-[#f1f1ef]' : 'text-[#161619]';
  const textMuted = isDark ? 'text-[#9e9e98]' : 'text-[#5c574e]';
  const barMuted = isDark ? 'bg-white/15' : 'bg-[#161619]/15';

  const bars = [0.42, 0.72, 0.54, 0.92, 0.68, 1.0, 0.8];

  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className={`relative w-full h-[138px] sm:h-[146px] ${frameBg} p-4 flex flex-col justify-between overflow-hidden mb-5 select-none`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-[#f05246] inline-block" />
          <span className={`font-mono text-[10px] tracking-widest uppercase ${textMuted}`}>
            {isAr ? 'مؤشرات الأداء المباشرة' : 'LIVE ANALYTICS'}
          </span>
        </div>
        <span className="font-mono text-[10px] font-bold text-[#f05246]">
          +38.4%
        </span>
      </div>

      {/* Main chart + KPI Tiles */}
      <div className="grid grid-cols-12 gap-3 items-stretch">
        {/* Bar + SVG trend curve */}
        <div className={`col-span-8 ${tileBg} p-2.5 h-[84px] relative flex items-end gap-1.5`}>
          {bars.map((val, i) => (
            <motion.div
              key={i}
              animate={{
                scaleY: [val * 0.72, val, val * 0.85, val * 0.72],
              }}
              transition={{
                duration: 2.8,
                delay: i * 0.14,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ originY: 1 }}
              className={`flex-1 h-12 ${
                i === 3 || i === 5 ? 'bg-[#f05246]' : barMuted
              }`}
            />
          ))}

          {/* Animated SVG Sparkline */}
          <svg
            viewBox="0 0 180 50"
            preserveAspectRatio="none"
            className="absolute inset-x-2 top-2 h-9 w-[calc(100%-16px)] pointer-events-none"
          >
            <motion.path
              d="M 4 40 L 34 26 L 62 32 L 94 12 L 124 22 L 152 6 L 176 14"
              fill="none"
              stroke="#f05246"
              strokeWidth="2.2"
              strokeLinecap="square"
              initial={{ pathLength: 0.2 }}
              animate={{ pathLength: [0.25, 1, 0.25] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        </div>

        {/* Dual Mini KPI Readouts */}
        <div className="col-span-4 flex flex-col justify-between gap-2">
          <div className={`${tileBg} px-2.5 py-2 flex-1 flex flex-col justify-center`}>
            <span className={`font-mono text-[9px] uppercase ${textMuted}`}>KPI</span>
            <motion.span
              animate={{ opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="font-mono text-[13px] font-black text-[#f05246] leading-tight"
            >
              14.2K
            </motion.span>
          </div>
          <div className={`${tileBg} px-2.5 py-2 flex-1 flex items-center justify-between`}>
            <span className={`font-mono text-[10px] font-bold ${textMain}`}>24ms</span>
            <span className="w-1.5 h-3 bg-[#f05246] inline-block" />
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * 04. Bilingual RTL & LTR: Alternating mirrored UI blocks demonstrating seamless Arabic & English flow.
 */
export const BilingualRtlLtrIllustration: React.FC<IllustrationProps> = ({
  isDark = true,
  isAr = true,
}) => {
  const frameBg = isDark ? 'bg-[#09090d]' : 'bg-[#FAF4E6]';
  const cardBg = isDark ? 'bg-[#17171f]' : 'bg-[#fffdf8]';
  const textMain = isDark ? 'text-[#f1f1ef]' : 'text-[#161619]';
  const textMuted = isDark ? 'text-[#9e9e98]' : 'text-[#5c574e]';
  const lineMuted = isDark ? 'bg-white/20' : 'bg-[#161619]/20';

  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className={`relative w-full h-[138px] sm:h-[146px] ${frameBg} p-4 flex flex-col justify-between overflow-hidden mb-5 select-none`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-[#f05246] inline-block" />
          <span className={`font-mono text-[10px] tracking-widest uppercase ${textMuted}`}>
            {isAr ? 'دعم اتجاه ثنائي اللغة' : 'BIDIRECTIONAL UI'}
          </span>
        </div>
        <span className="font-mono text-[10px] font-bold text-[#f05246]">
          RTL ⇄ LTR
        </span>
      </div>

      {/* Alternating Mirrored Layout Panels */}
      <div className="relative grid grid-cols-11 gap-2 items-center">
        {/* RTL Block */}
        <motion.div
          animate={{ opacity: [1, 0.55, 1] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className={`col-span-5 ${cardBg} p-2.5 h-[78px] flex flex-col justify-between items-end`}
        >
          <div className="flex items-center gap-1.5">
            <span className="font-cairo text-[10px] font-bold text-[#f05246]">عربي</span>
            <span className="w-2.5 h-2.5 bg-[#f05246] inline-block" />
          </div>
          <div className="w-full flex flex-col items-end gap-1.5">
            <div className="h-[4px] w-4/5 bg-[#f05246]" />
            <div className={`h-[4px] w-3/5 ${lineMuted}`} />
            <div className={`h-[4px] w-2/5 ${lineMuted}`} />
          </div>
        </motion.div>

        {/* Center animated swap badge */}
        <div className="col-span-1 flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.18, 1] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-6 bg-[#f05246] text-white font-mono text-[11px] font-bold flex items-center justify-center shrink-0"
          >
            ⇄
          </motion.div>
        </div>

        {/* LTR Block */}
        <motion.div
          animate={{ opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className={`col-span-5 ${cardBg} p-2.5 h-[78px] flex flex-col justify-between items-start`}
        >
          <div className="flex items-center gap-1.5">
            <span className={`w-2.5 h-2.5 ${isDark ? 'bg-white' : 'bg-[#161619]'} inline-block`} />
            <span className={`font-mono text-[10px] font-bold ${textMain}`}>EN</span>
          </div>
          <div className="w-full flex flex-col items-start gap-1.5">
            <div className="h-[4px] w-4/5 bg-[#f05246]" />
            <div className={`h-[4px] w-3/5 ${lineMuted}`} />
            <div className={`h-[4px] w-2/5 ${lineMuted}`} />
          </div>
        </motion.div>
      </div>
    </div>
  );
};
