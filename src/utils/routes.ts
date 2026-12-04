import type { NavSectionItem } from '../SidebarNav';

export const HOME_SECTIONS: NavSectionItem[] = [
  { id: 'hero', num: '01', labelEn: 'HOME', labelAr: 'الرئيسية' },
  { id: 'tools', num: '02', labelEn: 'TECH STACK', labelAr: 'الأدوات' },
  { id: 'skills', num: '03', labelEn: 'CAPABILITIES', labelAr: 'ما أقدمه' },
  { id: 'selected-work', num: '04', labelEn: 'SELECTED WORK', labelAr: 'أعمال مختارة' },
  { id: 'about-preview', num: '05', labelEn: 'ABOUT', labelAr: 'مين عبدالله؟' },
  { id: 'showcase-bridge', num: '06', labelEn: 'LIVE SCREENS', labelAr: 'شاشات الأعمال' },
  { id: 'contact', num: '07', labelEn: "LET'S TALK", labelAr: 'لنتحدث معاً' },
];

export const SECTION_TO_PATH: Record<string, string> = {
  hero: '/',
  tools: '/tools',
  skills: '/skills',
  'selected-work': '/selected-work',
  'about-preview': '/about',
  'showcase-bridge': '/live-screens',
  contact: '/lets-talk',
};

export const PATH_TO_SECTION: Record<string, string> = {
  '/': 'hero',
  '/home': 'hero',
  '/tools': 'tools',
  '/tech-stack': 'tools',
  '/skills': 'skills',
  '/capabilities': 'skills',
  '/selected-work': 'selected-work',
  '/work': 'selected-work',
  '/about': 'about-preview',
  '/about-preview': 'about-preview',
  '/live-screens': 'showcase-bridge',
  '/showcase-bridge': 'showcase-bridge',
  '/lets-talk': 'contact',
};

export const HOME_SECTION_TITLES: Record<string, { ar: string; en: string }> = {
  hero: { ar: 'الرئيسية', en: 'Home' },
  tools: { ar: 'الأدوات', en: 'Tech Stack' },
  skills: { ar: 'ما أقدمه', en: 'Capabilities' },
  'selected-work': { ar: 'أعمال مختارة', en: 'Selected Work' },
  'about-preview': { ar: 'مين عبدالله؟', en: 'About' },
  'showcase-bridge': { ar: 'شاشات الأعمال', en: 'Live Screens' },
  contact: { ar: 'لنتحدث معاً', en: "Let's Talk" },
};

export const ROUTE_TITLES: Record<string, { ar: string; en: string }> = {
  '/': { ar: 'الرئيسية', en: 'Home' },
  '/projects': { ar: 'المشاريع', en: 'Projects' },
  '/updates': { ar: 'التحديثات', en: 'Updates' },
  '/contact': { ar: 'تواصل معي وباقات الأسعار', en: "Let's Talk & Pricing" },
  '/case-study': { ar: 'دراسة الحالة', en: 'Case Study' },
  '/catalog': { ar: 'الأدوات والكتالوج', en: 'Catalog' },
  '/dot': { ar: 'التجارب', en: 'Experiments' },
  '/loading': { ar: 'التحميل', en: 'Loading' },
  '/error': { ar: 'خطأ 500', en: 'Error 500' },
};

export function normalizePath(pathname: string): string {
  if (pathname.length > 1) {
    return pathname.replace(/\/+$/, '');
  }
  return pathname;
}
