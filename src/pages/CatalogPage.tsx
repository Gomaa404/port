import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SiteFooter } from '../SiteFooter';

interface CatalogPageProps {
  theme?: 'light' | 'dark';
  language?: 'ar' | 'en';
}

interface CatalogObject {
  id: string;
  code: string;
  titleAr: string;
  titleEn: string;
  categoryAr: string;
  categoryEn: string;
  previewBg: string;
  textColor: string;
  previewContent: React.ReactNode;
}

const CATALOG_ITEMS: CatalogObject[] = [
  {
    id: 'obj-1',
    code: 'AG / OBJECT 001',
    titleAr: 'قالب معرض أعمال',
    titleEn: 'Portfolio System',
    categoryAr: 'موقع / قالب',
    categoryEn: 'SITE / FRAMEWORK',
    previewBg: 'bg-[#25202e]',
    textColor: 'text-[#e3d7f0]',
    previewContent: (
      <div className="flex flex-col justify-between h-full p-6">
        <p className="font-mono text-xs opacity-80">AG / OBJECT 001</p>
        <div className="font-dot text-3xl sm:text-4xl leading-tight">
          <p>YOUR</p>
          <p>NEXT</p>
          <p>CHAPTER.</p>
        </div>
        <p className="font-mono text-xs opacity-75">A PORTFOLIO FRAMEWORK</p>
      </div>
    ),
  },
  {
    id: 'obj-2',
    code: 'AG / OBJECT 002',
    titleAr: 'دليل الهوية البصرية',
    titleEn: 'Brand Guidelines',
    categoryAr: 'هوية / قالب',
    categoryEn: 'GUIDELINES / VOL. 01',
    previewBg: 'bg-[#cfcec7]',
    textColor: 'text-[#20201f]',
    previewContent: (
      <div className="flex flex-col justify-between h-full p-6">
        <p className="font-mono text-xs opacity-80">AG / OBJECT 002</p>
        <div className="font-sans font-bold text-3xl sm:text-4xl leading-tight tracking-tight">
          <p>THE</p>
          <p>BRAND</p>
          <p>BOOK.</p>
        </div>
        <p className="font-mono text-xs opacity-75">GUIDELINES / VOL. 01</p>
      </div>
    ),
  },
  {
    id: 'obj-3',
    code: 'AG / OBJECT 003',
    titleAr: 'أدوات الشبكات المعيارية',
    titleEn: 'Grid Toolkit',
    categoryAr: 'تصميم / أداة',
    categoryEn: 'DESIGN / SYSTEM',
    previewBg: 'bg-[#1c1c1c]',
    textColor: 'text-[#eaeae5]',
    previewContent: (
      <div className="flex flex-col justify-between h-full p-6">
        <p className="font-mono text-xs opacity-80">AG / OBJECT 003</p>
        <div className="grid grid-cols-5 gap-2 my-auto h-24">
          {[1, 2, 3, 4, 5].map((col) => (
            <div
              key={col}
              className="bg-white/10 rounded flex items-center justify-center font-mono text-xs"
            >
              0{col}
            </div>
          ))}
        </div>
        <p className="font-mono text-xs opacity-75">STRUCTURE / WITHOUT LIMITS</p>
      </div>
    ),
  },
  {
    id: 'obj-4',
    code: 'AG / OBJECT 004',
    titleAr: 'عينات الخطوط والتايبوغرافي',
    titleEn: 'Type Specimen',
    categoryAr: 'خطوط / مورد',
    categoryEn: 'FONTS / RESOURCE',
    previewBg: 'bg-[#373143]',
    textColor: 'text-[#f0dbff]',
    previewContent: (
      <div className="flex flex-col justify-between h-full p-6">
        <p className="font-mono text-xs opacity-80">AG / OBJECT 004</p>
        <span className="font-dot text-7xl select-none">Aa</span>
        <p className="font-mono text-xs opacity-75 tracking-wider">
          ABCDEFGHIJKLMNOPQRSTUVWXYZ
        </p>
      </div>
    ),
  },
  {
    id: 'obj-5',
    code: 'AG / OBJECT 005',
    titleAr: 'قالب العروض التقديمية',
    titleEn: 'Presentation Kit',
    categoryAr: 'عرض تقديمي / قالب',
    categoryEn: 'DECK / TEMPLATE',
    previewBg: 'bg-[#a0a494]',
    textColor: 'text-[#161714]',
    previewContent: (
      <div className="flex flex-col justify-between h-full p-6">
        <p className="font-mono text-xs opacity-80">AG / OBJECT 005</p>
        <div className="font-sans font-bold text-3xl sm:text-4xl leading-tight">
          <p>MAKE</p>
          <p>YOUR</p>
          <p>POINT.</p>
        </div>
        <p className="font-mono text-xs opacity-75">A BETTER WAY TO PRESENT.</p>
      </div>
    ),
  },
  {
    id: 'obj-6',
    code: 'AG / OBJECT 006',
    titleAr: 'أساسيات وتوكنز الواجهات',
    titleEn: 'UI Foundations',
    categoryAr: 'واجهات / توكنز',
    categoryEn: 'INTERFACE / TOKENS',
    previewBg: 'bg-[#24262d]',
    textColor: 'text-[#d5d9e4]',
    previewContent: (
      <div className="flex flex-col justify-between h-full p-6">
        <p className="font-mono text-xs opacity-80">AG / OBJECT 006</p>
        <div className="space-y-2 my-auto">
          <div className="bg-[#d5d9e4] text-[#24262d] font-sans text-xs font-semibold py-1.5 px-3 rounded">
            Primary Action ↗
          </div>
          <div className="bg-[#363943] text-[#d5d9e4] font-sans text-xs py-1.5 px-3 rounded">
            Secondary Action
          </div>
        </div>
        <p className="font-mono text-xs opacity-75">DESIGN TOKENS & SYSTEM</p>
      </div>
    ),
  },
];

export const CatalogPage: React.FC<CatalogPageProps> = ({
  theme = 'dark',
  language = 'ar',
}) => {
  const isAr = language === 'ar';
  const isDark = theme === 'dark';
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'all' | 'templates' | 'tools'>('all');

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
      data-node-id="20:417"
      data-name="06 · Catalog · ar · night · /catalog"
    >
      {/* Main content without bulky navbar */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto">
        {/* ========================================================= */}
        {/* 02 Hero                                                   */}
        {/* ========================================================= */}
        <section
          className="relative w-full px-6 sm:px-10 lg:px-14 pt-24 sm:pt-28 pb-16 lg:pb-20 overflow-hidden"
          data-node-id="20:443"
          data-name="02 Hero"
        >
          <div className="flex items-center justify-between pb-2 mb-6">
            <p
              className={`${
                isAr ? 'font-cairo' : 'font-mono'
              } text-[13px] sm:text-[15px] uppercase tracking-wider text-[#f05246]`}
              data-node-id="20:444"
            >
              {isAr ? '٠٦ / الكتالوج' : '06 / CATALOG'}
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
            <h1
              className={`${
                isAr ? 'font-cairo font-medium' : 'font-sans font-medium'
              } text-5xl sm:text-7xl lg:text-[69px] leading-[1.15] select-none`}
            >
              <span>{isAr ? 'أدوات' : 'DIGITAL'}</span>
              <br />
              <span className="text-[#f36b60] relative inline-block">
                {isAr ? 'رقمية' : 'OBJECTS'}
                <span className="block h-[2.5px] w-24 bg-gradient-to-r from-[#f05246] to-transparent rounded-full mt-2" />
              </span>
            </h1>

            <p
              className={`max-w-[480px] text-lg sm:text-xl lg:text-[19px] leading-relaxed pt-2 ${
                isDark ? 'text-[#b1b1ac]' : 'text-[#595963]'
              }`}
              data-node-id="20:447"
            >
              {isAr
                ? 'مجموعة من الأدوات والقوالب والأفكار القابلة لإعادة الاستخدام، صُنعت للتفاصيل التي تهم.'
                : 'A curated set of reusable frameworks, templates, and digital assets made for details that matter.'}
            </p>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 03 Resource Grid                                          */}
        {/* ========================================================= */}
        <section
          className="w-full px-6 sm:px-10 lg:px-14 py-14 lg:py-20"
          data-node-id="20:448"
          data-name="03 Resource grid"
        >
          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-8 pb-8 text-sm sm:text-base font-mono">
            <button
              onClick={() => setActiveTab('all')}
              className={`transition-colors cursor-pointer ${
                activeTab === 'all'
                  ? 'text-[#f36b60] font-bold underline underline-offset-8'
                  : 'text-[#b1b1ac] hover:text-white'
              }`}
            >
              {isAr ? 'كل الأدوات [٠٦]' : 'ALL OBJECTS [06]'}
            </button>
            <button
              onClick={() => setActiveTab('templates')}
              className={`transition-colors cursor-pointer ${
                activeTab === 'templates'
                  ? 'text-[#f36b60] font-bold underline underline-offset-8'
                  : 'text-[#b1b1ac] hover:text-white'
              }`}
            >
              {isAr ? 'قوالب' : 'TEMPLATES'}
            </button>
            <button
              onClick={() => setActiveTab('tools')}
              className={`transition-colors cursor-pointer ${
                activeTab === 'tools'
                  ? 'text-[#f36b60] font-bold underline underline-offset-8'
                  : 'text-[#b1b1ac] hover:text-white'
              }`}
            >
              {isAr ? 'أدوات' : 'TOOLS'}
            </button>
          </div>

          {/* Cards 3-column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-6">
            {CATALOG_ITEMS.map((item) => (
              <div
                key={item.id}
                className={`group rounded-2xl overflow-hidden border flex flex-col justify-between transition-all duration-300 hover:shadow-2xl cursor-pointer ${
                  isDark
                    ? 'bg-[#141418] border-white/5 hover:border-[#f36b60]/50'
                    : 'bg-[#ffffff] border-black/5 hover:border-[#f36b60]/50'
                }`}
              >
                {/* Object Preview Canvas */}
                <div
                  className={`h-[280px] w-full rounded-t-xl overflow-hidden ${item.previewBg} ${item.textColor} transition-transform duration-500 group-hover:scale-[1.02]`}
                >
                  {item.previewContent}
                </div>

                {/* Object Metadata */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3
                      className={`${
                        isAr ? 'font-cairo font-bold' : 'font-sans font-bold'
                      } text-xl group-hover:text-[#f36b60] transition-colors`}
                    >
                      {isAr ? item.titleAr : item.titleEn}
                    </h3>
                    <span className="text-xl text-[#f36b60] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                      {isAr ? '↖' : '↗'}
                    </span>
                  </div>

                  <p
                    className={`font-mono text-xs ${
                      isDark ? 'text-[#b1b1ac]' : 'text-[#62625b]'
                    }`}
                  >
                    {isAr ? item.categoryAr : item.categoryEn}
                  </p>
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
