import { useState, useEffect } from 'react';
import {
  HashRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import { FloatingControls } from './FloatingControls';
import { NavigationEditorialMenu } from './NavigationEditorialMenu';
import { SidebarNav, NavSectionItem } from './SidebarNav';
import { PersonalHome } from './PersonalHome';
import { PixelZoomIntro } from './PixelZoomIntro';
import { ProjectsPage } from './pages/ProjectsPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ProcessPage } from './pages/ProcessPage';
import { CatalogPage } from './pages/CatalogPage';
import { DotPage } from './pages/DotPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ErrorPage } from './pages/ErrorPage';
import { LoadingPage } from './pages/LoadingPage';
import { ErrorBoundary } from './components/ErrorBoundary';

const HOME_SECTIONS: NavSectionItem[] = [
  { id: 'hero', num: '01', labelEn: 'HOME', labelAr: 'الرئيسية' },
  { id: 'bio', num: '02', labelEn: 'IDENTITY', labelAr: 'الهوية' },
  { id: 'about-preview', num: '03', labelEn: 'ABOUT', labelAr: 'نبذة عني' },
  { id: 'career-journey', num: '04', labelEn: 'CAREER', labelAr: 'المسار المهني' },
  { id: 'skills', num: '05', labelEn: 'CAPABILITIES', labelAr: 'ما أقدمه' },
  { id: 'selected-work', num: '06', labelEn: 'SELECTED WORK', labelAr: 'أعمال مختارة' },
  { id: 'contact', num: '07', labelEn: 'TALK', labelAr: 'لنتحدث' },
];

function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function MainAppContent() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [language, setLanguage] = useState<'ar' | 'en'>('ar');
  const [editorialMenuOpen, setEditorialMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isIntroActive, setIsIntroActive] = useState<boolean>(true);

  const location = useLocation();
  const navigate = useNavigate();

  // Intro is only active on the home route
  const isIntroShowing = location.pathname === '/' && isIntroActive;

  // Apply html dir and theme classes
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  // Handle active section on home page scroll
  useEffect(() => {
    if (location.pathname !== '/') return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + 220;
      for (const sec of HOME_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sec.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const scrollToSection = (id: string) => {
    setEditorialMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          const offset = 80;
          const elementPosition = el.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
        }
      }, 100);
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
    }
    setActiveSection(id);
  };

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className={`relative min-h-screen transition-colors duration-200 ${
        theme === 'dark'
          ? 'bg-black text-[#f1f1ef]'
          : 'bg-white text-[#111111]'
      } selection:bg-[#f05246] selection:text-white`}
    >
      {/* Floating Controls (AG Logo + Lang, Theme, Menu) */}
      <FloatingControls
        onOpenMenu={() => setEditorialMenuOpen(true)}
        onLogoClick={() => {
          if (location.pathname === '/') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            navigate('/');
          }
        }}
        theme={theme}
        onThemeToggle={setTheme}
        language={language}
        onLanguageToggle={setLanguage}
        hideMenus={isIntroShowing}
      />

      {/* Editorial Menu Fullscreen Overlay */}
      <NavigationEditorialMenu
        isOpen={editorialMenuOpen}
        onClose={() => setEditorialMenuOpen(false)}
        activePath={location.pathname}
        language={language}
        onLanguageToggle={setLanguage}
      />

      {/* Sidebar Nav: Fixed Sidebar with Logo, Section Indicators, and Theme/Language/Menu Controls */}
      <SidebarNav
        sections={(!isIntroShowing && location.pathname === '/') ? HOME_SECTIONS : []}
        activeSection={activeSection}
        onNavigate={scrollToSection}
        language={language}
        onLanguageToggle={setLanguage}
        theme={theme}
        onThemeToggle={setTheme}
        onOpenMenu={() => setEditorialMenuOpen(true)}
        hideMenus={isIntroShowing}
        onLogoClick={() => {
          if (location.pathname === '/') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            navigate('/');
          }
        }}
      />

      {/* Main Content Area — Full width, transparent floating sidebar over content */}
      <main className="w-full min-h-screen">
        {/* Page Routes */}
        <AnimatePresence mode="wait">
          <ErrorBoundary theme={theme} language={language}>
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PixelZoomIntro
                  theme={theme}
                  language={language}
                  onActiveChange={setIsIntroActive}
                  onComplete={() => setIsIntroActive(false)}
                >
                  <PersonalHome
                    onNavigate={(target) => {
                      if (target === 'projects') {
                        navigate('/projects');
                      } else if (target === 'about') {
                        navigate('/about');
                      } else {
                        scrollToSection(target);
                      }
                    }}
                    onOpenCaseStudy={(caseStudyId) => {
                      navigate(`/case-study/${caseStudyId}`);
                    }}
                    onOpenContact={() => {
                      const contactEl = document.getElementById('contact');
                      if (contactEl) {
                        const y = contactEl.getBoundingClientRect().top + window.scrollY;
                        window.scrollTo({ top: y - 80, behavior: 'smooth' });
                      } else {
                        navigate('/contact');
                      }
                    }}
                    onScrollToTop={() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    theme={theme}
                    language={language}
                  />
                </PixelZoomIntro>
              }
            />
            <Route
              path="/about"
              element={<AboutPage theme={theme} language={language} />}
            />
            <Route
              path="/process"
              element={<ProcessPage theme={theme} language={language} />}
            />
            <Route
              path="/projects"
              element={<ProjectsPage theme={theme} language={language} />}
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
              path="/contact"
              element={<ContactPage theme={theme} language={language} />}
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
        </ErrorBoundary>
      </AnimatePresence>
    </main>
  </div>
);
}

export function App() {
  return (
    <HashRouter>
      <ScrollToTopOnRouteChange />
      <MainAppContent />
    </HashRouter>
  );
}

export default App;
