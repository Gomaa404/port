import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import { FloatingControls } from './FloatingControls';
import { SidebarNav } from './SidebarNav';
import { PersonalHome } from './PersonalHome';
import { PixelZoomIntro } from './PixelZoomIntro';
import { ErrorBoundary } from './components/ErrorBoundary';
import ErrorPage from './pages/ErrorPage';
import { PROJECTS } from './portfolioData';
import { cancelActiveSmoothScroll, smoothScrollToSectionId, smoothScrollToTop } from './utils/smoothScroll';
import {
  HOME_SECTIONS,
  SECTION_TO_PATH,
  PATH_TO_SECTION,
  HOME_SECTION_TITLES,
  ROUTE_TITLES,
  normalizePath,
} from './utils/routes';
import {
  STORAGE_KEYS,
  getInitialTheme,
  getInitialLanguage,
  writeStorage,
} from './utils/preferences';

// Lazy-load secondary routes to keep initial Home bundle lightweight & fast
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const UpdatesPage = lazy(() => import('./pages/UpdatesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((m) => ({ default: m.CaseStudyPage }))
);
const CatalogPage = lazy(() =>
  import('./pages/CatalogPage').then((m) => ({ default: m.CatalogPage }))
);
const DotPage = lazy(() =>
  import('./pages/DotPage').then((m) => ({ default: m.DotPage }))
);
const LoadingPage = lazy(() => import('./pages/LoadingPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const PageSuspenseFallback: React.FC<{ isDark: boolean }> = ({ isDark }) => (
  <div
    className={`min-h-screen w-full transition-colors duration-200 ${
      isDark ? 'bg-black' : 'bg-[#FAF4E6]'
    }`}
  />
);

function ScrollToTopOnRouteChange() {
  const { pathname, state } = useLocation();
  const prevIsHomeRef = useRef<boolean>(Boolean(PATH_TO_SECTION[normalizePath(pathname)]));

  useEffect(() => {
    const clean = normalizePath(pathname);
    const currentIsHome = Boolean(PATH_TO_SECTION[clean]);
    const wasHome = prevIsHomeRef.current;
    prevIsHomeRef.current = currentIsHome;

    // Never snap scroll to top when moving between Home section routes (e.g. / <-> /tools)
    if (currentIsHome && wasHome) return;
    if ((state as { scrollTo?: string } | null)?.scrollTo) return;
    if (currentIsHome && clean !== '/') return;

    cancelActiveSmoothScroll();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, state]);

  return null;
}

function MainAppContent() {
  const location = useLocation();
  const navigate = useNavigate();

  const cleanPath = normalizePath(location.pathname);
  const pathSectionId = PATH_TO_SECTION[cleanPath];
  const isHomeRoute = Boolean(pathSectionId);

  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [language, setLanguage] = useState<'ar' | 'en'>(getInitialLanguage);
  const [activeSection, setActiveSection] = useState<string>(pathSectionId || 'hero');
  const [isIntroActive, setIsIntroActive] = useState<boolean>(() => cleanPath === '/');

  // Lock scroll spy briefly during click-triggered smooth scroll to prevent title/indicator jitter
  const programmaticScrollUntilRef = useRef<number>(0);
  const skipNextRouteScrollRef = useRef<boolean>(false);

  const isIntroShowing = cleanPath === '/' && isIntroActive;

  // Support legacy hash links (e.g. /#/projects -> /projects, /#tools -> /tools)
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;

    if (hash.startsWith('#/')) {
      navigate(hash.slice(1), { replace: true });
      return;
    }

    const anchor = hash.slice(1);
    if (anchor && SECTION_TO_PATH[anchor]) {
      navigate(SECTION_TO_PATH[anchor], { replace: true });
    }
  }, [navigate]);

  // Sync html attributes & dynamic localized document.title across routes AND active Home section
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;

    let entry: { ar: string; en: string };

    if (isHomeRoute) {
      entry =
        HOME_SECTION_TITLES[activeSection] ||
        HOME_SECTION_TITLES[pathSectionId] ||
        HOME_SECTION_TITLES.hero;
    } else if (cleanPath.startsWith('/case-study')) {
      const slug = cleanPath.replace(/^\/case-study\/?/, '');
      const matchedProject = slug
        ? PROJECTS.find(
            (p) =>
              String(p.id) === slug ||
              p.title.toLowerCase() === slug.toLowerCase() ||
              p.title.toLowerCase().replace(/\s+/g, '-') === slug.toLowerCase()
          )
        : undefined;
      entry = matchedProject
        ? { ar: `دراسة الحالة · ${matchedProject.title}`, en: `Case Study · ${matchedProject.title}` }
        : ROUTE_TITLES['/case-study'];
    } else {
      entry = ROUTE_TITLES[cleanPath] || { ar: 'الصفحة غير موجودة', en: '404 Not Found' };
    }

    document.title =
      language === 'ar'
        ? `عبدالله جمعة · ${entry.ar}`
        : `Abdallah Gomaa · ${entry.en}`;
    writeStorage(STORAGE_KEYS.language, language);
  }, [language, cleanPath, isHomeRoute, activeSection, pathSectionId]);

  useEffect(() => {
    const bgColor = theme === 'dark' ? '#000000' : '#FAF4E6';
    document.documentElement.style.backgroundColor = bgColor;
    document.body.style.backgroundColor = bgColor;
    writeStorage(STORAGE_KEYS.theme, theme);
  }, [theme]);

  // Handle active section on home page scroll (rAF-throttled viewport spy for zero scroll lag)
  useEffect(() => {
    if (!isHomeRoute) return;

    let rafLock = false;

    const computeActiveSection = () => {
      rafLock = false;
      if (performance.now() < programmaticScrollUntilRef.current) return;

      if (window.scrollY < 80) {
        setActiveSection((prev) => (prev === HOME_SECTIONS[0].id ? prev : HOME_SECTIONS[0].id));
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        const lastId = HOME_SECTIONS[HOME_SECTIONS.length - 1].id;
        setActiveSection((prev) => (prev === lastId ? prev : lastId));
        return;
      }

      const triggerY = window.innerHeight * 0.35;
      let matchedId = HOME_SECTIONS[0].id;

      for (const sec of HOME_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom > triggerY) {
          matchedId = sec.id;
          break;
        }
        if (rect.top <= triggerY) {
          matchedId = sec.id;
        }
      }

      setActiveSection((prev) => (prev === matchedId ? prev : matchedId));
    };

    const handleScroll = () => {
      if (rafLock) return;
      rafLock = true;
      requestAnimationFrame(computeActiveSection);
    };

    computeActiveSection();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomeRoute, isIntroShowing]);

  // Handle direct deep-link section routes (/tools, /skills, /about, /contact, etc.) & browser back/forward
  useEffect(() => {
    if (!isHomeRoute) return;

    if (skipNextRouteScrollRef.current) {
      skipNextRouteScrollRef.current = false;
      return;
    }

    const stateTarget = (location.state as { scrollTo?: string } | null)?.scrollTo;
    const targetId = stateTarget || pathSectionId;
    if (!targetId) return;

    if (targetId !== 'hero') {
      setIsIntroActive(false);
    }

    setActiveSection(targetId);

    if (targetId === 'hero') {
      programmaticScrollUntilRef.current = performance.now() + 900;
      smoothScrollToTop();
      return;
    }

    let attempts = 0;
    const tryScroll = () => {
      programmaticScrollUntilRef.current = performance.now() + 1100;
      if (smoothScrollToSectionId(targetId) || attempts > 45) {
        return;
      }
      attempts += 1;
      requestAnimationFrame(tryScroll);
    };
    const timer = setTimeout(() => requestAnimationFrame(tryScroll), 50);
    return () => clearTimeout(timer);
  }, [isHomeRoute, pathSectionId, location.state]);

  const scrollToSection = (id: string) => {
    if (id.startsWith('route:')) {
      const targetPath = id.slice('route:'.length);
      navigate(targetPath);
      return;
    }

    const targetPath = SECTION_TO_PATH[id] || '/';
    programmaticScrollUntilRef.current = performance.now() + 1100;
    setActiveSection(id);

    if (!isHomeRoute) {
      navigate(targetPath, { state: { scrollTo: id } });
      return;
    }

    if (cleanPath !== targetPath) {
      skipNextRouteScrollRef.current = true;
      navigate(targetPath);
    }

    if (id === 'hero') {
      smoothScrollToTop();
    } else {
      smoothScrollToSectionId(id);
    }
  };

  const sidebarSections = isHomeRoute && !isIntroShowing ? HOME_SECTIONS : [];

  // Normalize home section paths so switching / <-> /tools <-> /lets-talk never unmounts PersonalHome
  const transitionKey = isHomeRoute ? 'home-view' : cleanPath;
  const routesLocation = isHomeRoute
    ? { ...location, pathname: '/' }
    : { ...location, pathname: cleanPath };

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className={`relative min-h-screen transition-colors duration-200 ${
        theme === 'dark'
          ? 'bg-black text-[#f1f1ef]'
          : 'bg-[#FAF4E6] text-[#111111]'
      } selection:bg-[#f05246] selection:text-white`}
    >
      {/* Navigation Top Bar */}
      <FloatingControls
        onLogoClick={() => {
          scrollToSection('hero');
        }}
        theme={theme}
        onThemeToggle={setTheme}
        language={language}
        onLanguageToggle={setLanguage}
        hideMenus={isIntroShowing}
      />

      {/* Fixed Right UL-Only Sidebar Indicator Rail (Home only) */}
      <SidebarNav
        sections={sidebarSections}
        activeSection={activeSection}
        onNavigate={scrollToSection}
        language={language}
        theme={theme}
        hideMenus={!isHomeRoute || isIntroShowing}
      />

      {/* Main Content Area */}
      <main className="w-full min-h-screen">
        <ErrorBoundary resetKey={transitionKey} theme={theme} language={language}>
          <Suspense fallback={<PageSuspenseFallback isDark={theme === 'dark'} />}>
            <AnimatePresence mode="wait">
              <Routes location={routesLocation} key={transitionKey}>
                <Route
                  path="/"
                  element={
                    <PixelZoomIntro
                      theme={theme}
                      language={language}
                      skipIntro={cleanPath !== '/'}
                      onActiveChange={setIsIntroActive}
                      onComplete={() => setIsIntroActive(false)}
                    >
                      <PersonalHome
                        onNavigate={(target) => {
                          if (target === 'projects') {
                            navigate('/projects');
                          } else {
                            scrollToSection(target);
                          }
                        }}
                        onOpenCaseStudy={(caseStudyId) => {
                          navigate(`/case-study/${caseStudyId}`);
                        }}
                        onScrollToTop={() => {
                          scrollToSection('hero');
                        }}
                        theme={theme}
                        language={language}
                      />
                    </PixelZoomIntro>
                  }
                />
                <Route
                  path="/projects"
                  element={<ProjectsPage theme={theme} language={language} />}
                />
                <Route
                  path="/updates"
                  element={<UpdatesPage theme={theme} language={language} />}
                />
                <Route
                  path="/contact"
                  element={<ContactPage theme={theme} language={language} />}
                />
                <Route
                  path="/talk"
                  element={<Navigate to="/contact" replace />}
                />
                <Route
                  path="/process"
                  element={<Navigate to="/updates" replace />}
                />
                <Route
                  path="/case-study"
                  element={<CaseStudyPage theme={theme} language={language} />}
                />
                <Route
                  path="/case-study/:id"
                  element={<CaseStudyPage theme={theme} language={language} />}
                />
                <Route
                  path="/catalog"
                  element={<CatalogPage theme={theme} language={language} />}
                />
                <Route
                  path="/dot"
                  element={<DotPage theme={theme} language={language} />}
                />
                <Route
                  path="/loading"
                  element={<LoadingPage theme={theme} language={language} />}
                />
                <Route
                  path="/error"
                  element={<ErrorPage theme={theme} language={language} />}
                />
                <Route
                  path="*"
                  element={<NotFoundPage theme={theme} language={language} />}
                />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </ErrorBoundary>
      </main>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTopOnRouteChange />
      <MainAppContent />
    </BrowserRouter>
  );
}

export default App;
