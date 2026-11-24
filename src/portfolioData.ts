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
  email: 'abdullah.gomaa.dev@gmail.com',
  phone: '+20 111 956 1081',
  education: 'علوم الحاسب والمعلومات • Zagazig University',
  cvUrl: '/Abdallahmohamedgomaa.pdf',
  portrait: '/assets/abdallah-portrait.webp',
};

export const STATS: Stat[] = [
  { value: '2+', labelAr: 'سنوات خبرة', labelEn: 'Years Exp.' },
  { value: '10+', labelAr: 'مشاريع مكتملة', labelEn: 'Projects' },
  { value: '5+', labelAr: 'عملاء سعداء', labelEn: 'Clients' },
  { value: '99%', labelAr: 'نسبة الرضا', labelEn: 'Satisfaction' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com/Gomaa404', label: 'GitHub ↗', labelAr: 'جيت هب ↗' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/gomaa404', label: 'LinkedIn ↗', labelAr: 'لينكد إن ↗' },
  { name: 'Stack Overflow', url: 'https://stackoverflow.com/users/27645986/abdallhagomaa', label: 'Stack Overflow ↗', labelAr: 'ستاك أوفر فلو ↗' },
  { name: 'Email', url: 'mailto:abdullah.gomaa.dev@gmail.com', label: 'Email ↗', labelAr: 'البريد الإلكتروني ↗' },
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
    accentColor: '#8B5CF6',
    bgDark: 'bg-[#1e1b4b]',
    bgLight: 'bg-[#ede9fe]',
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
    roleAr: 'مهندس واجهات أمامية ومختص أنظمة الويب',
    roleEn: 'Frontend Engineer & Specialist',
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
    roleAr: 'مهندس واجهات مستقل واستشاري برمجيات',
    roleEn: 'Senior Frontend Freelance Engineer',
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
    title: 'مهندس واجهات ومستشار برمجيات حر',
    titleEn: 'Senior Frontend Freelance Engineer',
    company: 'عمل حر ومشاريع عملاء دولية',
    companyEn: 'Independent Freelance & Consulting',
    period: '2024 – حتى الآن',
    periodEn: '2024 – Present',
    desc: 'بناء وتطوير تطبيقات SaaS ومتاجر إلكترونية وحلول رقمية عالية الأداء للعملاء حول العالم باستخدام Next.js و TypeScript و GSAP.',
    descEn: 'Architecting high-converting SaaS platforms, e-commerce storefronts, and motion-rich web apps for global clients.',
  },
  {
    id: 2,
    title: 'مهندس واجهات أمامية ومختص أنظمة الويب',
    titleEn: 'Frontend Engineer & Specialist',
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
    title: 'E-Commerce App',
    desc: 'متجر إلكتروني متكامل المزايا مبني باستخدام TypeScript و Next.js. يتضمن صفحات المنتجات، سلة المشتريات، وتجربة إتمام طلب سلسة وسريعة مع نشر على منصة Vercel.',
    descEn: 'Full-featured e-commerce storefront built with TypeScript and Next.js. Includes product pages, cart, and a clean checkout flow — deployed on Vercel.',
    image: '/projects/ecommerce.webp',
    tags: ['TypeScript', 'Next.js', 'Vercel'],
    tagsAr: ['تايب سكريبت', 'نيكست جي إس', 'فيرسل'],
    demo: 'https://e-commerce-gamma-pearl-64.vercel.app',
    github: 'https://github.com/Gomaa404/e-commerce',
    featured: true,
    color: '#7c3aed',
  },
  {
    id: 2,
    num: '02',
    title: 'LinkedIn-Style Post Feed',
    desc: 'واجهة خلاصة منشورات اجتماعية مستوحاة من منصة LinkedIn — تتضمن إنشاء المنشورات، التفاعل بالإعجاب والتعليقات، وتصميماً متجاوباً بالكامل يعمل بسلاسة على كافة الشاشات.',
    descEn: 'A social feed UI inspired by LinkedIn — includes post creation, like/comment interactions, and a responsive layout. Live on Vercel.',
    image: '/projects/linkedin-post.webp',
    tags: ['React', 'JavaScript', 'CSS'],
    tagsAr: ['رياكت', 'جافا سكريبت', 'تصميم واجهات'],
    demo: 'https://linked-post-seven.vercel.app',
    github: 'https://github.com/Gomaa404/linked-Post',
    featured: true,
    color: '#0891b2',
  },
  {
    id: 3,
    num: '03',
    title: 'Mealify Landing Page',
    desc: 'صفحة هبوط احترافية لمطعم مبنية باستخدام HTML & CSS فقط. تتميز بأقسام انسيابية، وتصميم متجاوب، وتخطيط عصري يبرز الأطباق وقوائم الطعام بأناقة بصرية.',
    descEn: 'A polished restaurant landing page built with pure HTML & CSS. Features smooth sections, responsive design, and a modern food-focused layout.',
    image: '/projects/mealify.webp',
    tags: ['HTML', 'CSS'],
    tagsAr: ['صفحة هبوط', 'تصميم متجاوب', 'واجهات ويب'],
    demo: 'https://gomaa404.github.io/Mealify-page/',
    github: 'https://github.com/Gomaa404/Mealify-page',
    featured: true,
    color: '#f59e0b',
  },
  {
    id: 4,
    num: '04',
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
    id: 5,
    num: '05',
    title: 'Fokir Portfolio Template',
    desc: 'قالب سيرة ذاتية ومعرض أعمال شخصي متجاوب مبني بـ CSS و HTML و Bootstrap، يعرض المهارات والأعمال وأقسام التواصل بنظام شبكي منظم.',
    descEn: 'A responsive personal portfolio template built with CSS and HTML showcasing skills, portfolio, and contact sections.',
    image: '/projects/fokir.webp',
    tags: ['HTML', 'CSS', 'Bootstrap'],
    tagsAr: ['معرض أعمال', 'تصميم متجاوب', 'بوتستراب'],
    demo: 'https://gomaa404.github.io/fokir/',
    github: 'https://github.com/Gomaa404/fokir',
    color: '#7c3aed',
  },
  {
    id: 6,
    num: '06',
    title: 'DevFolio Template',
    desc: 'قالب محفظة أعمال مطور برمجيات مبني بـ HTML & CSS و Bootstrap مع أقسام للمشاريع والمهارات ومعلومات التواصل — تصميم أنيق وواضح.',
    descEn: 'A developer-focused portfolio HTML template with sections for projects, skills, and contact — built to be clean and professional.',
    image: '/projects/devfolio.webp',
    tags: ['HTML', 'CSS', 'Bootstrap'],
    tagsAr: ['محفظة مطور', 'واجهات ويب', 'بوتستراب'],
    demo: 'https://gomaa404.github.io/DevFolio/',
    github: 'https://github.com/Gomaa404/DevFolio',
    color: '#10b981',
  },
  {
    id: 7,
    num: '07',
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
  {
    id: 8,
    num: '08',
    title: 'HTML & CSS Template One',
    desc: 'قالب موقع ويب متكامل ومتعدد الأقسام مبني بهيكل HTML دلالي و CSS عصرية — متجاوب بالكامل مع الشاشات ومبني بدقة بكسل متناهية.',
    descEn: 'A complete multi-section landing page template built with semantic HTML and modern CSS — fully responsive and pixel-perfect.',
    image: '/projects/html-template.webp',
    tags: ['HTML', 'CSS'],
    tagsAr: ['هيكل دلالي', 'تصميم متجاوب', 'معايير الويب'],
    demo: 'https://gomaa404.github.io/HTML_And_CSS_Template_One-/',
    github: 'https://github.com/Gomaa404/HTML_And_CSS_Template_One-',
    color: '#8b5cf6',
  },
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
