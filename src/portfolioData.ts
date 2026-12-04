export interface Project {
  id: number;
  num: string;
  title: string;
  desc: string;
  descEn: string;
  image: string;
  tags: string[];
  tagsAr?: string[];
  demo: string;
  github: string;
  featured?: boolean;
  color?: string;
}

export interface Experience {
  id: number;
  title: string;
  titleEn: string;
  company: string;
  companyEn: string;
  period: string;
  periodEn: string;
  desc: string;
  descEn: string;
}

export interface CareerMilestone {
  id: string;
  num: string;
  year: string;
  yearEn: string;
  isCurrent?: boolean;
  companyAr: string;
  companyEn: string;
  roleAr: string;
  roleEn: string;
  badgeAr: string;
  badgeEn: string;
  storyAr: string;
  storyEn: string;
  highlightAr: string;
  highlightEn: string;
  tags: string[];
  tagsAr?: string[];
  accentColor: string;
  bgDark: string;
  bgLight: string;
}

export interface Skill {
  name: string;
  level: number;
  category: 'core' | 'framework' | 'tools';
}

export interface Stat {
  value: string;
  labelAr: string;
  labelEn: string;
}

export interface CompanyLogoItem {
  id: string;
  nameAr: string;
  nameEn: string;
  roleAr: string;
  roleEn: string;
  bgClass: string;
  textClass: string;
  logoUrl?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  label: string;
  labelAr?: string;
}

export type ProjectItem = Project;

export const PERSONAL_INFO = {
  name: 'عبدالله محمد جمعة',
  nameEn: 'Abdallah Mohamed Gomaa',
  role: 'مطور واجهات أمامية • أنظمة CRM & SaaS',
  roleEn: 'Frontend Developer • CRM & SaaS Systems',
  tagline: 'بناء أنظمة CRM & ERP، منصات SaaS، ولوحات تحكم تفاعلية عربي وإنجليزي بأداء استثنائي.',
  taglineEn: 'Engineering CRM & ERP systems, SaaS platforms, and bilingual dashboards with exceptional performance.',
  bio: 'أنا عبدالله محمد جمعة — مطور واجهات أمامية متخصص في بناء أنظمة الـ CRM و ERP ومنصات SaaS ولوحات التحكم التفاعلية (Dashboards) باللغتين العربية والإنجليزية (RTL & LTR). أهوى تحويل المتطلبات المعقدة إلى منتجات رقمية سريعة وسلسة وعالية الجودة.',
  bioSub: 'خبرة عملية عميقة في تطوير دورات عمل المؤسسات، إدارة البيانات المعقدة، والواجهات التفاعلية عالية الأداء.',
  location: 'القاهرة، مصر',
  locationEn: 'Cairo, Egypt',
  email: 'abdallahgomaa.dev@gmail.com',
  phone: '+20 111 956 1081',
  whatsapp: '+20 102 563 9482',
  whatsappUrl: 'https://wa.me/201025639482',
  education: 'علوم الحاسب والمعلومات • Zagazig University',
  cvUrl: '/Abdallahmohamedgomaa.pdf',
  portrait: '/assets/abdallah-portrait.webp',
  heroAvatar: '/assets/abdallah-hero-avatar.webp',
};

export const STATS: Stat[] = [
  { value: '2+', labelAr: 'سنوات خبرة', labelEn: 'Years Exp.' },
  { value: '10+', labelAr: 'مشاريع مكتملة', labelEn: 'Projects' },
  { value: '5+', labelAr: 'عملاء سعداء', labelEn: 'Clients' },
  { value: '99%', labelAr: 'نسبة الرضا', labelEn: 'Satisfaction' },
];

export const COMPANY_LOGOS: CompanyLogoItem[] = [
  {
    id: 'vodafone',
    nameAr: 'فودافون',
    nameEn: 'Vodafone',
    roleAr: 'مطور واجهات أمامية',
    roleEn: 'Frontend Developer',
    bgClass: 'bg-[#E60000]',
    textClass: 'text-white',
  },
  {
    id: 'icareer',
    nameAr: 'آي كارير',
    nameEn: 'iCareer',
    roleAr: 'شريك ومسار مهني',
    roleEn: 'Career & Tech Partner',
    bgClass: 'bg-[#2b4b39]',
    textClass: 'text-white',
    logoUrl: '/assets/logos/icareer.png',
  },
  {
    id: 'creativa',
    nameAr: 'مراكز إبداع مصر الرقمية (Creativa)',
    nameEn: 'Creativa Innovation Hubs',
    roleAr: 'مراكز إبداع مصر الرقمية',
    roleEn: 'Digital Egypt Innovation Hub',
    bgClass: 'bg-white',
    textClass: 'text-[#161619]',
    logoUrl: '/assets/logos/creativa.png',
  },
  {
    id: 'mrooj',
    nameAr: 'شركة مروج للتسويق',
    nameEn: 'Mrooj Marketing Agency',
    roleAr: 'مطور واجهات أمامية',
    roleEn: 'Frontend Developer',
    bgClass: 'bg-white',
    textClass: 'text-[#161619]',
    logoUrl: '/assets/logos/mrooj.png',
  },
  {
    id: 'aura',
    nameAr: 'أورا للاتصالات',
    nameEn: 'Aura Communication',
    roleAr: 'تطوير واجهات ومشاريع',
    roleEn: 'Frontend & Web Solutions',
    bgClass: 'bg-white',
    textClass: 'text-[#161619]',
    logoUrl: '/assets/logos/aura.png',
  },
  {
    id: 'route',
    nameAr: 'أكاديمية روت',
    nameEn: 'Route Academy',
    roleAr: 'تدريب تطوير الواجهات',
    roleEn: 'Frontend Diploma',
    bgClass: 'bg-[#01298b]',
    textClass: 'text-white',
    logoUrl: '/assets/logos/route.png',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com/Gomaa404', label: 'GitHub ↗', labelAr: 'جيت هب ↗' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/gomaa404', label: 'LinkedIn ↗', labelAr: 'لينكد إن ↗' },
  { name: 'Stack Overflow', url: 'https://stackoverflow.com/users/27645986/abdallhagomaa', label: 'Stack Overflow ↗', labelAr: 'ستاك أوفر فلو ↗' },
  { name: 'Email', url: 'mailto:abdallahgomaa.dev@gmail.com', label: 'Email ↗', labelAr: 'البريد الإلكتروني ↗' },
];

export const CAREER_MILESTONES: CareerMilestone[] = [
  {
    id: 'self-learning',
    num: '01',
    year: '2021 – 2022',
    yearEn: '2021 – 2022',
    isCurrent: false,
    companyAr: 'التعلم الذاتي وتأسيس المهارات',
    companyEn: 'Self-Learning & Foundations',
    roleAr: 'مستكشف وشغوف بهندسة الواجهات',
    roleEn: 'Frontend Explorer & Self-Taught Dev',
    badgeAr: 'التأسيس البرمجي',
    badgeEn: 'Foundations',
    storyAr:
      'انطلاق شرارة الشغف بعالم البرمجة وهندسة الويب. قضاء آلاف الساعات في استيعاب أساسيات الويب الدلالي، لغة JavaScript الحديثة (ES6+)، معمارية المتصفحات، وبناء عشرات المشاريع التجريبية لتأسيس فهم عميق للأكواد الخالية من العيوب.',
    storyEn:
      'The genesis of the software journey. Thousands of hours diving deep into semantic web architecture, modern ES6+ JavaScript, browser engines, and building exploratory projects to forge an unshakeable foundation in clean code.',
    highlightAr: 'بناء أكثر من 30 قالباً وتطبيقاً تجريبياً من الصفر',
    highlightEn: 'Over 30 exploratory web apps and templates built from scratch',
    tags: ['JavaScript (ES6+)', 'HTML5 & CSS3', 'DOM Architecture', 'Git & GitHub', 'Web Standards'],
    tagsAr: ['جافا سكريبت الحديثة', 'معايير الويب', 'معمارية المتصفحات', 'جيت وجيت هب', 'هياكل HTML'],
    accentColor: '#06B6D4',
    bgDark: 'bg-[#0f172a]',
    bgLight: 'bg-[#e2e8f0]',
  },
  {
    id: 'route-academy',
    num: '02',
    year: '2022 – 2023',
    yearEn: '2022 – 2023',
    isCurrent: false,
    companyAr: 'أكاديمية روت • Route Academy',
    companyEn: 'Route IT Academy',
    roleAr: 'متدرب تطوير واجهات أمامية متقدم',
    roleEn: 'Frontend Developer Trainee',
    badgeAr: 'تدريب تطبيقي مكثف',
    badgeEn: 'Intensive Diploma',
    storyAr:
      'تدريب برمجي مكثف وشامل على أحدث تقنيات الويب الحديثة تحت إشراف نخبة من كبار مهندسي البرمجيات. التعمق في فريم ورك React.js، هندسة إدارة الحالة عبر Redux Toolkit، معالجة الـ APIs المعقدة، وبناء مشاريع جماعية تحاكي بيئة العمل الإنتاجية للشركات الحقيقية.',
    storyEn:
      'Intensive hands-on professional frontend immersion supervised by senior engineers. Mastered React ecosystem, scalable state architectures with Redux Toolkit, complex RESTful integrations, and production-ready agile team builds.',
    highlightAr: 'إتمام مشاريع تخرج تجارية متكاملة بدرجة تميز',
    highlightEn: 'Delivered full-scale commercial graduation projects with distinction',
    tags: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'REST APIs', 'Agile / Scrum', 'TypeScript'],
    tagsAr: ['رياكت', 'ريدكس تولكيت', 'تايلويند', 'واجهات برمجية REST', 'إدارة الحالة', 'تايب سكريبت'],
    accentColor: '#ffffff',
    bgDark: 'bg-[#111114]',
    bgLight: 'bg-[#f4ede0]',
  },
  {
    id: 'mrooj-company',
    num: '03',
    year: '2023 – حتى الآن',
    yearEn: '2023 – Present',
    isCurrent: true,
    companyAr: 'شركة مروج • Mrooj Company',
    companyEn: 'Mrooj Company',
    roleAr: 'مطور واجهات أمامية وتطبيقات ويب',
    roleEn: 'Frontend Web Developer',
    badgeAr: 'مستمر حالياً • Active',
    badgeEn: 'Active Milestone',
    storyAr:
      'قيادة وتطوير واجهات منصات الشركة الرقمية ولوحات التحكم المتطورة. تحويل متطلبات الأعمال والتصاميم الدقيقة إلى واجهات مستخدم سريعة، متجاوبة، وتفاعلية بدرجة كفاءة استثنائية مع ربط محكم بالخدمات الخلفية وقواعد البيانات السحابية.',
    storyEn:
      'Architecting and engineering core company portals, enterprise admin dashboards, and dynamic client storefronts. Translating business roadmaps into responsive, blazing-fast, and accessible web experiences integrated with backend microservices.',
    highlightAr: 'تطوير لوحات إدارة متكاملة رفعت من كفاءة العمليات اليومية',
    highlightEn: 'Engineered mission-critical dashboards optimizing operational efficiency',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Admin Dashboards', 'Performance Tuning'],
    tagsAr: ['نيكست جي إس', 'رياكت', 'تايب سكريبت', 'لوحات تحكم إدارية', 'واجهات سريعة', 'تحسين الأداء'],
    accentColor: '#10B981',
    bgDark: 'bg-[#064e3b]',
    bgLight: 'bg-[#d1fae5]',
  },
  {
    id: 'vodafone',
    num: '04',
    year: '2024 – حتى الآن',
    yearEn: '2024 – Present',
    isCurrent: true,
    companyAr: 'شركة فودافون • Vodafone',
    companyEn: 'Vodafone',
    roleAr: 'مطور واجهات أمامية ومختص أنظمة الويب',
    roleEn: 'Frontend Developer & Specialist',
    badgeAr: 'مستمر حالياً • Active',
    badgeEn: 'Active Milestone',
    storyAr:
      'العمل ضمن بيئة الاتصالات المؤسسية الضخمة لشركة فودافون، والتركيز على بناء وصيانة واجهات مستخدم قياسية تخدم ملايين العمليات. تطبيق أعلى معايير أمان الويب، تحسين سرعة تحميل الصفحات (Core Web Vitals)، والالتزام التام بنظام التصميم المؤسسي الموحد.',
    storyEn:
      'Engineering enterprise-grade frontend solutions within Vodafone’s telecommunications ecosystem. Ensuring sub-second load times, rigorous Core Web Vitals optimization, bulletproof accessibility, and adherence to unified enterprise design systems.',
    highlightAr: 'تحسين معايير الأداء والسرعة للأنظمة المؤسسية',
    highlightEn: 'Accelerated performance metrics and reliability across enterprise tooling',
    tags: ['Enterprise React', 'Next.js', 'High-Scale Architecture', 'Design Systems', 'Core Web Vitals', 'CI/CD'],
    tagsAr: ['أنظمة التصميم المؤسسية', 'بنية اتصالات ضخمة', 'أمان الويب', 'معايير Core Web Vitals', 'تطبيقات كبرى'],
    accentColor: '#E60000',
    bgDark: 'bg-[#450a0a]',
    bgLight: 'bg-[#fee2e2]',
  },
  {
    id: 'freelance',
    num: '05',
    year: '2024 – حتى الآن',
    yearEn: '2024 – Present',
    isCurrent: true,
    companyAr: 'العمل الحر ومشاريع العملاء المستقلة',
    companyEn: 'Independent Freelance & Consulting',
    roleAr: 'مطور واجهات مستقل واستشاري برمجيات',
    roleEn: 'Senior Frontend Freelance Developer',
    badgeAr: 'مستمر حالياً • Active',
    badgeEn: 'Active Milestone',
    storyAr:
      'تقديم حلول برمجية متكاملة للعملاء والشركات الناشئة حول العالم. تصميم وبناء متاجر إلكترونية فائقة السرعة، مواقع تفاعلية سينمائية ثلاثية الأبعاد، وتطبيقات SaaS معمارية نظيفة تدعم التحويل والتوسع اللامحدود.',
    storyEn:
      'Delivering bespoke frontend engineering and consulting for global clients and startups. Building high-converting e-commerce storefronts, immersive GSAP motion experiences, and scalable SaaS platforms engineered for peak performance.',
    highlightAr: 'تسليم أكثر من 15 مشروعاً متكاملاً ومخصصاً لعملاء في الشرق الأوسط وأوروبا',
    highlightEn: 'Delivered 15+ bespoke production solutions for international clients',
    tags: ['Fullstack Next.js', 'GSAP & Motion', 'SaaS Architecture', 'E-Commerce', 'SEO & Speed', 'Client Strategy'],
    tagsAr: ['تطوير شامل Next.js', 'حركات تفاعلية GSAP', 'معمارية SaaS', 'متاجر إلكترونية', 'سرعة استثنائية'],
    accentColor: '#F05246',
    bgDark: 'bg-[#3b0712]',
    bgLight: 'bg-[#ffe4e6]',
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: 1,
    title: 'مطور واجهات ومستشار برمجيات حر',
    titleEn: 'Senior Frontend Freelance Developer',
    company: 'عمل حر ومشاريع عملاء دولية',
    companyEn: 'Independent Freelance & Consulting',
    period: '2024 – حتى الآن',
    periodEn: '2024 – Present',
    desc: 'بناء وتطوير تطبيقات SaaS ومتاجر إلكترونية وحلول رقمية عالية الأداء للعملاء حول العالم باستخدام Next.js و TypeScript و GSAP.',
    descEn: 'Architecting high-converting SaaS platforms, e-commerce storefronts, and motion-rich web apps for global clients.',
  },
  {
    id: 2,
    title: 'مطور واجهات أمامية ومختص أنظمة الويب',
    titleEn: 'Frontend Developer & Specialist',
    company: 'شركة فودافون • Vodafone',
    companyEn: 'Vodafone',
    period: '2024 – حتى الآن',
    periodEn: '2024 – Present',
    desc: 'العمل ضمن بيئة الاتصالات المؤسسية الضخمة لفودافون وتطوير واجهات قياسية عالية الكفاءة والأمان ومطابقة لأنظمة التصميم الموحدة.',
    descEn: 'Building scalable telecom applications, core design system compliance, and mission-critical enterprise workflows.',
  },
  {
    id: 3,
    title: 'مطور واجهات أمامية وتطبيقات ويب',
    titleEn: 'Frontend Web Developer',
    company: 'شركة مروج • Mrooj Company',
    companyEn: 'Mrooj Company',
    period: '2023 – حتى الآن',
    periodEn: '2023 – Present',
    desc: 'تطوير منصات الشركة ولوحات التحكم الإدارية وربط واجهات المستخدم المتجاوبة بالخدمات الخلفية وقواعد البيانات السحابية.',
    descEn: 'Engineering company portals, enterprise admin dashboards, and dynamic client storefronts with high performance.',
  },
  {
    id: 4,
    title: 'متدرب تطوير واجهات أمامية متقدم',
    titleEn: 'Frontend Developer Trainee',
    company: 'أكاديمية روت • Route Academy',
    companyEn: 'Route IT Academy',
    period: '2022 – 2023',
    periodEn: '2022 – 2023',
    desc: 'تدريب تطبيقي مكثف وشامل على React.js و Redux Toolkit و TypeScript وبناء مشاريع إنتاجية متكاملة تحاكي بيئة الشركات.',
    descEn: 'Intensive frontend immersion mastering React ecosystem, state management architectures, and commercial graduation builds.',
  },
  {
    id: 5,
    title: 'مستكشف وشغوف بهندسة الواجهات',
    titleEn: 'Frontend Explorer & Learner',
    company: 'التعلم الذاتي وتأسيس المهارات',
    companyEn: 'Self-Learning & Foundations',
    period: '2021 – 2022',
    periodEn: '2021 – 2022',
    desc: 'تأسيس الشغف البرمجي والتعمق في أساسيات الويب الدلالي، لغة JavaScript الحديثة، ومعمارية المتصفحات وبناء أكثر من 30 قالباً.',
    descEn: 'Built foundational software engineering skills, mastering semantic HTML, modern JavaScript, and building 30+ exploratory apps.',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    num: '01',
    title: 'ShopMart Storefront',
    desc: 'متجر إلكتروني متكامل المزايا مبني بـ Next.js و TypeScript و shadcn/ui. يتضمن استعراض المنتجات، الفئات، العلامات التجارية، سلة المشتريات، وتجربة إتمام طلب سريعة على Vercel.',
    descEn: 'Full-featured e-commerce storefront built with Next.js, TypeScript, and shadcn/ui. Includes products catalog, categories, brands, cart, and smooth checkout — live on Vercel.',
    image: '/projects/ecommerce.webp',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    tagsAr: ['نيكست جي إس', 'تايب سكريبت', 'تايلويند', 'فيرسل'],
    demo: 'https://e-commerce-gamma-pearl-64.vercel.app',
    github: 'https://github.com/Gomaa404/e-commerce',
    featured: true,
    color: '#ffffff',
  },
  {
    id: 2,
    num: '02',
    title: 'Nouxer Social App',
    desc: 'منصة تواصل اجتماعي حديثة مبنية بـ React 19 و Tailwind CSS v4 و TanStack Query — تتضمن نظام مصادقة متكامل، نشر التحديثات، التعليقات، الإعجابات، والمفضلة.',
    descEn: 'Modern social network built with React 19, Tailwind CSS v4, TanStack Query & shadcn/ui — authentication, posts, comments, likes, bookmarks, and notifications.',
    image: '/projects/linkedin-post.webp',
    tags: ['React 19', 'Tailwind v4', 'TanStack Query', 'Vercel'],
    tagsAr: ['رياكت 19', 'تايلويند v4', 'إدارة البيانات', 'منصة اجتماعية'],
    demo: 'https://linked-post-seven.vercel.app',
    github: 'https://github.com/Gomaa404/linked-Post',
    featured: true,
    color: '#0891b2',
  },
  {
    id: 3,
    num: '03',
    title: 'Daniels Creative Portfolio',
    desc: 'موقع بورتفوليو إبداعي حديث يتميز بواجهة زجاجية (Glassmorphism)، خط كتابة ديناميكي في المقدمة، أقسام الخدمات، ومعرض أعمال قابل للتصفية بالكامل.',
    descEn: 'Modern creative portfolio website featuring sleek glassmorphism UI, animated hero typing, structured services grid, and filterable project showcase.',
    image: '/projects/daniels.webp',
    tags: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript'],
    tagsAr: ['إتش تي إم إل 5', 'سي إس إس 3', 'بوتستراب 5', 'جافا سكريبت'],
    demo: 'https://gomaa404.github.io/Daniels/',
    github: 'https://github.com/Gomaa404/Daniels',
    featured: true,
    color: '#c9a66b',
  },
  {
    id: 4,
    num: '04',
    title: 'DevFolio Dark Redesign',
    desc: 'إعادة تصميم شاملة ومحدّثة لقالب DevFolio بالوضع الداكن وتأثيرات Glassmorphism، مع شريط تنقل ذكي، عرض للمهارات والخدمات، ومعرض أعمال حديث.',
    descEn: 'Completely overhauled DevFolio dark-mode redesign with frosted glassmorphism cards, dynamic hero typing, metrics counters, and refined typography.',
    image: '/projects/devfolio.webp',
    tags: ['UI/UX Redesign', 'Dark Theme', 'Bootstrap', 'CSS3'],
    tagsAr: ['إعادة تصميم', 'ثيم داكن', 'بوتستراب', 'واجهات حديثة'],
    demo: 'https://gomaa404.github.io/DevFolio/',
    github: 'https://github.com/Gomaa404/DevFolio',
    featured: true,
    color: '#0ea5e9',
  },
  {
    id: 5,
    num: '05',
    title: 'Mealify Landing Page',
    desc: 'صفحة هبوط احترافية لمطعم مبنية باستخدام HTML & CSS فقط. تتميز بأقسام انسيابية، وتصميم متجاوب، وتخطيط عصري يبرز الأطباق وقوائم الطعام بأناقة بصرية.',
    descEn: 'A polished restaurant landing page built with pure HTML & CSS. Features smooth sections, responsive design, and a modern food-focused layout.',
    image: '/projects/mealify.webp',
    tags: ['HTML', 'CSS', 'Responsive'],
    tagsAr: ['صفحة هبوط', 'تصميم متجاوب', 'واجهات ويب'],
    demo: 'https://gomaa404.github.io/Mealify-page/',
    github: 'https://github.com/Gomaa404/Mealify-page',
    color: '#f59e0b',
  },
  {
    id: 6,
    num: '06',
    title: 'CRUD Dashboard',
    desc: 'تطبيق إدارة بيانات بلغة JavaScript مع دعم كافة عمليات الإنشاء والقراءة والتحديث والحذف (CRUD). واجهة مستخدم مريحة مع حفظ وإدارة البيانات محلياً.',
    descEn: 'A JavaScript CRUD application with full create, read, update, and delete operations. Clean UI with local state management.',
    image: '/projects/cruds.webp',
    tags: ['JavaScript', 'HTML', 'CSS'],
    tagsAr: ['لوحة تحكم', 'إدارة بيانات', 'جافا سكريبت'],
    demo: 'https://gomaa404.github.io/cruds/',
    github: 'https://github.com/Gomaa404/cruds',
    color: '#0891b2',
  },
  {
    id: 7,
    num: '07',
    title: 'Fokir Portfolio Template',
    desc: 'قالب سيرة ذاتية ومعرض أعمال شخصي متجاوب مبني بـ CSS و HTML و Bootstrap، يعرض المهارات والأعمال وأقسام التواصل بنظام شبكي منظم.',
    descEn: 'A responsive personal portfolio template built with CSS and HTML showcasing skills, services showcase, and portfolio sections.',
    image: '/projects/fokir.webp',
    tags: ['HTML', 'CSS', 'Bootstrap'],
    tagsAr: ['معرض أعمال', 'تصميم متجاوب', 'بوتستراب'],
    demo: 'https://gomaa404.github.io/fokir/',
    github: 'https://github.com/Gomaa404/fokir',
    color: '#ffffff',
  },
  {
    id: 8,
    num: '08',
    title: 'Leon Agency Landing',
    desc: 'قالب موقع وكالة رقمية متكامل ومتعدد الأقسام مبني بهيكل HTML دلالي و CSS عصرية — متجاوب بالكامل مع الشاشات ومبني بدقة بكسل متناهية.',
    descEn: 'Leon agency multi-section landing page template built with semantic HTML and modern CSS — clean grid hierarchy and pixel precision.',
    image: '/projects/html-template.webp',
    tags: ['HTML', 'CSS', 'Landing Page'],
    tagsAr: ['هيكل دلالي', 'تصميم متجاوب', 'صفحة وكالة'],
    demo: 'https://gomaa404.github.io/HTML_And_CSS_Template_One-/',
    github: 'https://github.com/Gomaa404/HTML_And_CSS_Template_One-',
    color: '#ffffff',
  },
  {
    id: 9,
    num: '09',
    title: 'Bookmark Manager',
    desc: 'مدير إشارات مرجعية خفيف وسريع في المتصفح يتيح إضافة المواقع وحذفها وزيارتها مباشرة بنقرة واحدة، مع حفظ البيانات محلياً عبر LocalStorage.',
    descEn: 'A browser-based bookmark manager with add, delete, and visit functionality. Built in vanilla JavaScript with local storage persistence.',
    image: '/projects/bookmark.webp',
    tags: ['JavaScript', 'HTML', 'CSS'],
    tagsAr: ['تطبيق متصفح', 'حفظ محلي', 'أداة إنتاجية'],
    demo: 'https://gomaa404.github.io/Bookmark-/',
    github: 'https://github.com/Gomaa404/Bookmark-',
    color: '#f43f5e',
  },
];

export interface ShowcaseSnapshot {
  id: string;
  num: string;
  title: string;
  screenAr: string;
  screenEn: string;
  tools: string[];
  image: string;
  planId: 'landing' | 'dashboard' | 'saas' | 'custom';
}

export const SHOWCASE_SNAPSHOT_ROW_ONE: ShowcaseSnapshot[] = [
  { id: 'shopmart-home', num: '01', title: 'ShopMart Storefront', screenAr: 'الواجهة الرئيسية', screenEn: 'Hero Storefront', tools: ['Next.js', 'TypeScript', 'Tailwind CSS'], image: '/projects/ecommerce.webp', planId: 'saas' },
  { id: 'shopmart-products', num: '02', title: 'ShopMart Catalog', screenAr: 'شبكة المنتجات', screenEn: 'Products Grid', tools: ['Next.js', 'shadcn/ui', 'Vercel'], image: '/projects/ecommerce-products.webp', planId: 'saas' },
  { id: 'nouxer-signin', num: '03', title: 'Nouxer Social', screenAr: 'تسجيل الدخول', screenEn: 'Auth Experience', tools: ['React 19', 'Tailwind v4', 'Zod'], image: '/projects/linkedin-post.webp', planId: 'dashboard' },
  { id: 'daniels-hero', num: '04', title: 'Daniels Portfolio', screenAr: 'الواجهة الافتتاحية', screenEn: 'Hero Showcase', tools: ['HTML5', 'CSS3', 'Bootstrap 5'], image: '/projects/daniels.webp', planId: 'landing' },
  { id: 'devfolio-hero', num: '05', title: 'DevFolio Dark UI', screenAr: 'تصميم الوضع الداكن', screenEn: 'Dark Hero Redesign', tools: ['HTML5', 'CSS3', 'JavaScript'], image: '/projects/devfolio.webp', planId: 'landing' },
  { id: 'shopmart-categories', num: '06', title: 'ShopMart Categories', screenAr: 'تصنيفات المتجر', screenEn: 'Category Explorer', tools: ['TypeScript', 'Next.js', 'REST API'], image: '/projects/ecommerce-categories.webp', planId: 'saas' },
  { id: 'devfolio-about', num: '07', title: 'DevFolio About', screenAr: 'نبذة والمهارات', screenEn: 'Profile & Skills', tools: ['Bootstrap 5', 'CSS3', 'Glassmorphism'], image: '/projects/devfolio-about.webp', planId: 'dashboard' },
  { id: 'fokir-hero', num: '08', title: 'Fokir Studio', screenAr: 'واجهة استوديو', screenEn: 'Studio Landing', tools: ['HTML5', 'CSS3', 'Bootstrap'], image: '/projects/fokir.webp', planId: 'landing' },
  { id: 'mealify-hero', num: '09', title: 'Mealify Restaurant', screenAr: 'عرض المطعم', screenEn: 'Dining Landing', tools: ['HTML5', 'CSS3', 'Responsive UI'], image: '/projects/mealify.webp', planId: 'landing' },
  { id: 'cruds-ui', num: '10', title: 'CRUD Data App', screenAr: 'إدارة المنتجات', screenEn: 'Product Manager', tools: ['JavaScript', 'LocalStorage', 'DOM'], image: '/projects/cruds.webp', planId: 'dashboard' },
];

export const SHOWCASE_SNAPSHOT_ROW_TWO: ShowcaseSnapshot[] = [
  { id: 'daniels-works', num: '11', title: 'Daniels Gallery', screenAr: 'معرض الأعمال', screenEn: 'Selected Projects', tools: ['Bootstrap 5', 'JavaScript', 'Filter Grid'], image: '/projects/daniels-works.webp', planId: 'landing' },
  { id: 'shopmart-brands', num: '12', title: 'ShopMart Brands', screenAr: 'العلامات التجارية', screenEn: 'Brand Directory', tools: ['Next.js', 'TypeScript', 'Tailwind CSS'], image: '/projects/ecommerce-brands.webp', planId: 'saas' },
  { id: 'devfolio-services', num: '13', title: 'DevFolio Services', screenAr: 'الخدمات والإحصائيات', screenEn: 'Services & Counters', tools: ['CSS3', 'JavaScript', 'Dark UI'], image: '/projects/devfolio-services.webp', planId: 'dashboard' },
  { id: 'nouxer-register', num: '14', title: 'Nouxer Sign Up', screenAr: 'إنشاء حساب', screenEn: 'Account Onboarding', tools: ['React Hook Form', 'TanStack Query', 'Tailwind v4'], image: '/projects/nouxer-register.webp', planId: 'dashboard' },
  { id: 'daniels-services', num: '15', title: 'Daniels Services', screenAr: 'بطاقات الخدمات', screenEn: 'What I Do Grid', tools: ['HTML5', 'CSS3', 'UI Design'], image: '/projects/daniels-services.webp', planId: 'landing' },
  { id: 'leon-hero', num: '16', title: 'Leon Agency', screenAr: 'واجهة الوكالة', screenEn: 'Agency Hero', tools: ['HTML5', 'Modern CSS', 'Grid'], image: '/projects/html-template.webp', planId: 'landing' },
  { id: 'shopmart-apparel', num: '17', title: 'ShopMart Collection', screenAr: 'تفاصيل البطاقات', screenEn: 'Apparel Listings', tools: ['TypeScript', 'Next.js', 'shadcn/ui'], image: '/projects/ecommerce-products-2.webp', planId: 'saas' },
  { id: 'devfolio-work', num: '18', title: 'DevFolio Works', screenAr: 'معرض المشاريع', screenEn: 'Portfolio Cards', tools: ['Bootstrap', 'CSS3', 'Responsive'], image: '/projects/devfolio-work.webp', planId: 'landing' },
  { id: 'fokir-services', num: '19', title: 'Fokir Services', screenAr: 'الخدمات والبيانات', screenEn: 'About & Services', tools: ['HTML5', 'CSS3', 'Bootstrap'], image: '/projects/fokir-services.webp', planId: 'landing' },
  { id: 'leon-services', num: '20', title: 'Leon Architecture', screenAr: 'أقسام الخدمات', screenEn: 'UI Services Section', tools: ['HTML5', 'CSS3', 'Flexbox'], image: '/projects/leon-services.webp', planId: 'landing' },
];

export const SKILLS: Skill[] = [
  { name: 'React', level: 95, category: 'framework' },
  { name: 'JavaScript', level: 92, category: 'core' },
  { name: 'HTML5', level: 95, category: 'core' },
  { name: 'CSS3', level: 90, category: 'core' },
  { name: 'Tailwind CSS', level: 92, category: 'framework' },
  { name: 'Git', level: 92, category: 'tools' },
  { name: 'GitHub', level: 90, category: 'tools' },
  { name: 'Vite', level: 90, category: 'tools' },
  { name: 'Next.js', level: 88, category: 'framework' },
  { name: 'TypeScript', level: 85, category: 'core' },
  { name: 'Bootstrap', level: 88, category: 'framework' },
  { name: 'jQuery', level: 85, category: 'framework' },
  { name: 'Redux', level: 85, category: 'framework' },
  { name: 'Sass', level: 88, category: 'core' },
  { name: 'Figma', level: 85, category: 'tools' },
  { name: 'Vercel', level: 90, category: 'tools' },
  { name: 'Jira', level: 92, category: 'tools' },
  { name: 'Microsoft Office', level: 94, category: 'tools' },
  { name: 'Siebel CRM', level: 88, category: 'tools' },
  { name: 'Citrix', level: 86, category: 'tools' },
];

export type CurrencyCode =
  | 'SAR'
  | 'EGP'
  | 'USD'
  | 'AED'
  | 'KWD'
  | 'QAR'
  | 'BHD'
  | 'OMR'
  | 'JOD'
  | 'EUR'
  | 'GBP';

export interface CurrencyOption {
  code: CurrencyCode;
  labelAr: string;
  labelEn: string;
  symbolText: string;
  prefixSymbol?: boolean;
}

export const CURRENCY_OPTIONS: CurrencyOption[] = [
  { code: 'SAR', labelAr: 'السعودية (ريال)', labelEn: 'SAR — Saudi Riyal', symbolText: 'SAR' },
  { code: 'EGP', labelAr: 'مصر (جنيه مصري)', labelEn: 'EGP — Egyptian Pound', symbolText: 'EGP' },
  { code: 'USD', labelAr: 'دولي ($ دولار)', labelEn: 'USD — US Dollar', symbolText: '$', prefixSymbol: true },
  { code: 'AED', labelAr: 'الإمارات (AED)', labelEn: 'AED — UAE Dirham', symbolText: 'AED' },
  { code: 'KWD', labelAr: 'الكويت (KWD)', labelEn: 'KWD — Kuwaiti Dinar', symbolText: 'KWD' },
  { code: 'QAR', labelAr: 'قطر (QAR)', labelEn: 'QAR — Qatari Riyal', symbolText: 'QAR' },
  { code: 'BHD', labelAr: 'البحرين (BHD)', labelEn: 'BHD — Bahraini Dinar', symbolText: 'BHD' },
  { code: 'OMR', labelAr: 'عُمان (OMR)', labelEn: 'OMR — Omani Rial', symbolText: 'OMR' },
  { code: 'JOD', labelAr: 'الأردن (JOD)', labelEn: 'JOD — Jordanian Dinar', symbolText: 'JOD' },
  { code: 'EUR', labelAr: 'أوروبا (€ يورو)', labelEn: 'EUR — Euro', symbolText: '€', prefixSymbol: true },
  { code: 'GBP', labelAr: 'بريطانيا (£ إسترليني)', labelEn: 'GBP — British Pound', symbolText: '£', prefixSymbol: true },
];

export interface ServicePricingPlan {
  id: 'landing' | 'dashboard' | 'saas' | 'custom';
  num: string;
  popular?: boolean;
  popularBadgeAr?: string;
  popularBadgeEn?: string;
  isCustomPrice?: boolean;
  titleAr: string;
  titleEn: string;
  priceSar: string;
  priceSarEn?: string;
  priceUsd: string;
  prices: Record<CurrencyCode, string>;
  durationAr: string;
  durationEn: string;
  summaryAr: string;
  summaryEn: string;
  featuresAr: string[];
  featuresEn: string[];
}

export const SERVICE_PRICING_PLANS: ServicePricingPlan[] = [
  {
    id: 'landing',
    num: '01',
    popular: true,
    popularBadgeAr: 'أفضل اختيار · الأكثر استخداماً',
    popularBadgeEn: 'BEST CHOICE · MOST POPULAR',
    titleAr: 'موقع تعريفي / صفحة هبوط',
    titleEn: 'Landing Page & Brand Site',
    priceSar: '550',
    priceUsd: '$150',
    prices: {
      SAR: '550',
      EGP: '7,500',
      USD: '$150',
      AED: '550',
      KWD: '45',
      QAR: '550',
      BHD: '55',
      OMR: '58',
      JOD: '105',
      EUR: '€140',
      GBP: '£120',
    },
    durationAr: '3 - 5 أيام عمل',
    durationEn: '3 - 5 Days Delivery',
    summaryAr: 'مناسب للشركات الناشئة، صفحات الهبوط السريعة، وبناء حضور رقمي أنيق.',
    summaryEn: 'Ideal for startups, product launches, and high-converting personal brand sites.',
    featuresAr: [
      'تصميم متجاوب 100% للموبايل والديسكتوب',
      'دعم اللغة العربية والإنجليزية (RTL & LTR)',
      'حركات وتفاعلات سلسة + تهيئة SEO أساسية',
    ],
    featuresEn: [
      '100% responsive across mobile & desktop',
      'Bilingual Arabic & English (RTL & LTR)',
      'Smooth interactions & core SEO optimization',
    ],
  },
  {
    id: 'dashboard',
    num: '02',
    titleAr: 'لوحة تحكم / تطبيق ويب',
    titleEn: 'Dashboard & Web App',
    priceSar: '1,350',
    priceUsd: '$350',
    prices: {
      SAR: '1,350',
      EGP: '17,500',
      USD: '$350',
      AED: '1,300',
      KWD: '110',
      QAR: '1,300',
      BHD: '130',
      OMR: '135',
      JOD: '250',
      EUR: '€320',
      GBP: '£275',
    },
    durationAr: '7 - 12 يوم عمل',
    durationEn: '7 - 12 Days Delivery',
    summaryAr: 'واجهات إدارة بيانات وتقارير تفاعلية بـ React و Next.js و TypeScript.',
    summaryEn: 'Interactive admin panels, analytics views & React/Next.js + TypeScript web apps.',
    featuresAr: [
      'بناء معياري بـ React / Next.js + TypeScript',
      'ربط APIs وجداول ورسوم بيانية تفاعلية',
      'دعم Dark / Light Mode وصلاحيات المستخدمين',
    ],
    featuresEn: [
      'Modular React / Next.js + TypeScript architecture',
      'REST API integration, smart tables & charts',
      'Dark/Light theme & role-based UI states',
    ],
  },
  {
    id: 'saas',
    num: '03',
    titleAr: 'نظام CRM / ERP أو SaaS',
    titleEn: 'CRM / ERP & SaaS Platform',
    priceSar: '2,850+',
    priceUsd: '$750+',
    prices: {
      SAR: '2,850+',
      EGP: '37,500+',
      USD: '$750+',
      AED: '2,750+',
      KWD: '230+',
      QAR: '2,750+',
      BHD: '285+',
      OMR: '290+',
      JOD: '530+',
      EUR: '€700+',
      GBP: '£590+',
    },
    durationAr: '2 - 4 أسابيع',
    durationEn: '2 - 4 Weeks Delivery',
    summaryAr: 'أنظمة أعمال متكاملة لإدارة العملاء، المتاجر الكبيرة، والمنصات متعددة المستخدمين.',
    summaryEn: 'Full enterprise frontends for CRM/ERP workflows, large storefronts & SaaS products.',
    featuresAr: [
      'معمارية قابلة للتوسع وإدارة حالة متقدمة',
      'تكامل شامل مع الباك إند وبوابات الدفع',
      'تحسين الأداء القياسي (Core Web Vitals)',
    ],
    featuresEn: [
      'Scalable multi-view state & clean architecture',
      'Full backend, auth & payment flow integration',
      'Sub-second speed & Core Web Vitals optimization',
    ],
  },
  {
    id: 'custom',
    num: '04',
    isCustomPrice: true,
    titleAr: 'باقة مخصصة / استشارة',
    titleEn: 'Custom Scope / Sprint',
    priceSar: 'حسب النطاق',
    priceSarEn: 'Custom',
    priceUsd: 'Custom',
    prices: {
      SAR: 'حسب النطاق',
      EGP: 'حسب النطاق',
      USD: 'Custom',
      AED: 'حسب النطاق',
      KWD: 'حسب النطاق',
      QAR: 'حسب النطاق',
      BHD: 'حسب النطاق',
      OMR: 'حسب النطاق',
      JOD: 'حسب النطاق',
      EUR: 'Custom',
      GBP: 'Custom',
    },
    durationAr: 'مرن حسب الاتفاق',
    durationEn: 'Flexible Timeline',
    summaryAr: 'لتطوير ميزات محددة، تحسين أداء موقع قائم، أو تنفيذ مشروع بمواصفات خاصة.',
    summaryEn: 'Tailored feature sprints, UI/performance refactoring, or custom architecture.',
    featuresAr: [
      'تحليل المتطلبات ووضع خطة تنفيذ واضحة',
      'إمكانية التعاقد بالمشروع أو بنظام الساعات',
      'مراجعة الكود وتحسين السرعة وتجربة المستخدم',
    ],
    featuresEn: [
      'Discovery breakdown & clear milestone roadmap',
      'Fixed-milestone or hourly sprint flexibility',
      'Code audit, performance & UI polish upgrades',
    ],
  },
];

export const CAPABILITIES = [
  {
    num: '01',
    titleAr: 'واجهات متجاوبة وانسيابية',
    titleEn: 'Responsive Interfaces',
    descAr: 'تصاميم مريحة ومدروسة بعناية تعمل بتناسق تام على أجهزة سطح المكتب والأجهزة اللوحية والجوال.',
    descEn: 'Layouts that feel considered on desktop, tablet and mobile.',
    tech: 'RESPONSIVE / ACCESSIBLE',
  },
  {
    num: '02',
    titleAr: 'مكونات معيارية قابلة للتوسع',
    titleEn: 'Modular Component Systems',
    descAr: 'بناء واجهات مستخدم معيارية وقابلة لإعادة الاستخدام لضمان التناسق البصري وسرعة التطوير واستقرار الكود.',
    descEn: 'Reusable UI that keeps the experience consistent as it grows.',
    tech: 'REACT / NEXT.JS',
  },
  {
    num: '03',
    titleAr: 'أداء عالي وتفاصيل تصنع الفارق',
    titleEn: 'Performance & Polish',
    descAr: 'تفاعلات ناعمة، سرعة تحميل استثنائية (CWV)، سهولة وصول (A11y)، ولمسات بصرية متكاملة لا تُنسى.',
    descEn: 'Clear interactions, accessible patterns and thoughtful finishing.',
    tech: 'PERFORMANCE / UI POLISH',
  },
];

export interface ProjectUpdateScreen {
  image: string;
  labelAr: string;
  labelEn: string;
}

export interface ProjectUpdateItem {
  id: string;
  num: string;
  caseStudyId?: number;
  category: 'webapp' | 'redesign' | 'landing';
  badgeAr: string;
  badgeEn: string;
  versionTag: string;
  title: string;
  summaryAr: string;
  summaryEn: string;
  highlightsAr: string[];
  highlightsEn: string[];
  tags: string[];
  demo: string;
  github: string;
  screens: ProjectUpdateScreen[];
}

export const PROJECT_UPDATES: ProjectUpdateItem[] = [
  {
    id: 'shopmart-update',
    num: '01',
    caseStudyId: 1,
    category: 'webapp',
    badgeAr: 'تحديث شامل',
    badgeEn: 'MAJOR UPDATE',
    versionTag: 'v2.4 · 2025',
    title: 'ShopMart Storefront',
    summaryAr:
      'تطوير وتحديث واجهات المتجر الإلكتروني بالكامل بـ Next.js و TypeScript و shadcn/ui مع شاشات متعددة لاستعراض المنتجات والفئات والعلامات التجارية وإتمام الطلب.',
    summaryEn:
      'Major storefront refresh built with Next.js, TypeScript, and shadcn/ui adding dedicated views for product listings, categories, brands, and checkout.',
    highlightsAr: [
      'واجهة عرض منتجات سريعة مع بطاقات وتفاصيل منظمة للأصناف',
      'صفحات مستقلة لاستكشاف الفئات والعلامات التجارية',
      'نشر مباشر ومستقر على منصة Vercel بأداء عالٍ',
    ],
    highlightsEn: [
      'Fast responsive catalog grid with structured product cards',
      'Dedicated category explorer and brand directory views',
      'Live continuous deployment on Vercel with clean routing',
    ],
    tags: ['Next.js', 'TypeScript', 'shadcn/ui', 'Tailwind CSS'],
    demo: 'https://e-commerce-gamma-pearl-64.vercel.app',
    github: 'https://github.com/Gomaa404/e-commerce',
    screens: [
      { image: '/projects/ecommerce.webp', labelAr: 'الواجهة الرئيسية', labelEn: 'Hero Storefront' },
      { image: '/projects/ecommerce-products.webp', labelAr: 'شبكة المنتجات', labelEn: 'Products Grid' },
      { image: '/projects/ecommerce-categories.webp', labelAr: 'تصنيفات المتجر', labelEn: 'Category Explorer' },
      { image: '/projects/ecommerce-brands.webp', labelAr: 'العلامات التجارية', labelEn: 'Brand Directory' },
      { image: '/projects/ecommerce-products-2.webp', labelAr: 'تفاصيل البطاقات', labelEn: 'Apparel Listings' },
    ],
  },
  {
    id: 'nouxer-update',
    num: '02',
    caseStudyId: 2,
    category: 'webapp',
    badgeAr: 'إصدار حديث',
    badgeEn: 'LATEST BUILD',
    versionTag: 'v2.0 · React 19',
    title: 'Nouxer Social App',
    summaryAr:
      'إعادة بناء منصة التواصل الاجتماعي باستخدام React 19 و Tailwind CSS v4 و TanStack Query و Zod، مع شاشات مصادقة جديدة وتفاعل أسرع مع المنشورات.',
    summaryEn:
      'Re-engineered social platform powered by React 19, Tailwind CSS v4, TanStack Query, and Zod with refreshed onboarding and feed interactions.',
    highlightsAr: [
      'تجربة تسجيل دخول وإنشاء حساب محدثة مع التحقق عبر Zod',
      'إدارة حالة الطلبات والبيانات بكفاءة عبر TanStack Query',
      'دعم التفاعل اللحظي مع المنشورات والتعليقات والمفضلة',
    ],
    highlightsEn: [
      'Refreshed Sign In & Account Onboarding powered by Zod validation',
      'Cached server state and feed syncing via TanStack Query',
      'Responsive social feed with real-time comments & bookmarks',
    ],
    tags: ['React 19', 'Tailwind v4', 'TanStack Query', 'Zod'],
    demo: 'https://linked-post-seven.vercel.app',
    github: 'https://github.com/Gomaa404/linked-Post',
    screens: [
      { image: '/projects/linkedin-post.webp', labelAr: 'واجهة الدخول والخلاصة', labelEn: 'Auth & Feed UI' },
      { image: '/projects/nouxer-register.webp', labelAr: 'شاشة إنشاء الحساب', labelEn: 'Account Onboarding' },
    ],
  },
  {
    id: 'devfolio-redesign',
    num: '03',
    caseStudyId: 4,
    category: 'redesign',
    badgeAr: 'إعادة تصميم',
    badgeEn: 'UI REDESIGN',
    versionTag: 'v3.0 · Dark UI',
    title: 'DevFolio Dark Redesign',
    summaryAr:
      'إعادة تصميم شاملة لقالب DevFolio بهوية داكنة حديثة وبطاقات Glassmorphism واضحة مع تحديث أقسام المقدمة والنبذة والمهارات والخدمات ومعرض الأعمال.',
    summaryEn:
      'Complete dark-mode overhaul of DevFolio featuring clean Glassmorphism surfaces, redesigned Hero, Profile & Skills, Services, and Portfolio Cards.',
    highlightsAr: [
      'تحول كامل للوضع الداكن مع تباين مريح وتأثيرات زجاجية',
      'تحديث شامل لأقسام المهارات والخدمات والعدادات',
      'شبكة أعمال مرنة ومتجاوبة لمختلف المقاسات',
    ],
    highlightsEn: [
      'Full dark theme architecture with refined contrast & cards',
      'Redesigned Profile, Skills progress & Service counters',
      'Responsive portfolio grid for all screen viewports',
    ],
    tags: ['UI/UX Redesign', 'Dark Theme', 'Bootstrap', 'CSS3'],
    demo: 'https://gomaa404.github.io/DevFolio/',
    github: 'https://github.com/Gomaa404/DevFolio',
    screens: [
      { image: '/projects/devfolio.webp', labelAr: 'تصميم الوضع الداكن', labelEn: 'Dark Hero UI' },
      { image: '/projects/devfolio-about.webp', labelAr: 'نبذة والمهارات', labelEn: 'Profile & Skills' },
      { image: '/projects/devfolio-services.webp', labelAr: 'الخدمات والإحصائيات', labelEn: 'Services Grid' },
      { image: '/projects/devfolio-work.webp', labelAr: 'معرض المشاريع', labelEn: 'Portfolio Cards' },
    ],
  },
  {
    id: 'daniels-launch',
    num: '04',
    caseStudyId: 3,
    category: 'landing',
    badgeAr: 'إطلاق جديد',
    badgeEn: 'NEW LAUNCH',
    versionTag: 'v1.2 · Portfolio',
    title: 'Daniels Creative Portfolio',
    summaryAr:
      'إطلاق بورتفوليو جديد بتصميم نظيف وكتابة متحركة في الواجهة الافتتاحية، مع تبويب وتصفية أعمال المعرض وبطاقات الخدمات.',
    summaryEn:
      'Newly added creative portfolio featuring dynamic hero typing, structured services cards, and category-filterable portfolio gallery.',
    highlightsAr: [
      'واجهة افتتاحية حديثة مع حركة كتابة ديناميكية',
      'شبكة أعمال قابلة للتصفية الفورية حسب التصنيف',
      'بناء سريع ومتجاوب بـ Bootstrap 5 و JavaScript',
    ],
    highlightsEn: [
      'Clean glassmorphic header and animated hero headline',
      'Filterable project showcase with clean hover states',
      'Built cleanly with HTML5, CSS3, Bootstrap 5 & JS',
    ],
    tags: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript'],
    demo: 'https://gomaa404.github.io/Daniels/',
    github: 'https://github.com/Gomaa404/Daniels',
    screens: [
      { image: '/projects/daniels.webp', labelAr: 'الواجهة الافتتاحية', labelEn: 'Hero Showcase' },
      { image: '/projects/daniels-works.webp', labelAr: 'معرض الأعمال', labelEn: 'Selected Projects' },
      { image: '/projects/daniels-services.webp', labelAr: 'بطاقات الخدمات', labelEn: 'What I Do Grid' },
    ],
  },
  {
    id: 'fokir-refresh',
    num: '05',
    caseStudyId: 7,
    category: 'redesign',
    badgeAr: 'تحديث الواجهة',
    badgeEn: 'UI REFRESH',
    versionTag: 'v1.5 · Studio UI',
    title: 'Fokir Portfolio Studio',
    summaryAr:
      'تحديث لقطات وهيكلة أقسام الخدمات والتعريف الشخصي في قالب Fokir لضمان تناسق أوضح وتصفح أسرع على الجوال وسطح المكتب.',
    summaryEn:
      'Refreshed studio landing hierarchy across the Hero intro and About/Services grid for clearer typography and mobile responsiveness.',
    highlightsAr: [
      'تحسين توزيع بطاقات الخدمات والأقسام التعريفية',
      'تهيئة أفضل للاستجابة عبر الشاشات المتوسطة والصغيرة',
    ],
    highlightsEn: [
      'Tighter visual hierarchy across About & Services blocks',
      'Clean responsive behavior across mobile & tablet breakpoints',
    ],
    tags: ['HTML5', 'CSS3', 'Bootstrap'],
    demo: 'https://gomaa404.github.io/fokir/',
    github: 'https://github.com/Gomaa404/fokir',
    screens: [
      { image: '/projects/fokir.webp', labelAr: 'واجهة استوديو', labelEn: 'Studio Hero' },
      { image: '/projects/fokir-services.webp', labelAr: 'الخدمات والبيانات', labelEn: 'About & Services' },
    ],
  },
  {
    id: 'leon-sections',
    num: '06',
    caseStudyId: 8,
    category: 'landing',
    badgeAr: 'تحديث الأقسام',
    badgeEn: 'SECTION UPDATE',
    versionTag: 'v1.4 · CSS Grid',
    title: 'Leon Agency Landing',
    summaryAr:
      'تحديث وتوثيق أقسام الوكالة والخدمات في قالب Leon باستخدام CSS Grid و Flexbox الحديثة دون أي اعتماد على مكتبات ثقيلة.',
    summaryEn:
      'Refined Leon agency sections showcasing pure semantic HTML5, modern CSS Grid & Flexbox layouts without framework overhead.',
    highlightsAr: [
      'معمارية CSS خفيفة ومنظمة بنظام الشبكة والمرونة',
      'أقسام خدمات واضحة التباين والتباعد الهندسي',
    ],
    highlightsEn: [
      'Zero-bloat CSS Grid & Flexbox multi-section structure',
      'Balanced geometric spacing and crisp UI services section',
    ],
    tags: ['HTML5', 'Modern CSS', 'Grid', 'Flexbox'],
    demo: 'https://gomaa404.github.io/HTML_And_CSS_Template_One-/',
    github: 'https://github.com/Gomaa404/HTML_And_CSS_Template_One-',
    screens: [
      { image: '/projects/html-template.webp', labelAr: 'واجهة الوكالة', labelEn: 'Agency Hero' },
      { image: '/projects/leon-services.webp', labelAr: 'أقسام الخدمات', labelEn: 'UI Services Section' },
    ],
  },
];
