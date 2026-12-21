import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { type PageId } from './data/content';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { IntroSplash } from './components/IntroSplash';
import { FloatingRequestWidget } from './components/FloatingRequestWidget';
import { ARCH_EASE, ScrollProgressRail } from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { SystemsPage } from './pages/SystemsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const VALID_PAGES: PageId[] = ['home', 'services', 'systems', 'projects', 'about', 'contact'];

function parseHash(): { page: PageId; sectionId?: string } {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { page: 'home' };
  const [pagePart, sectionPart] = raw.split('/');
  if (VALID_PAGES.includes(pagePart as PageId)) {
    return { page: pagePart as PageId, sectionId: sectionPart || undefined };
  }
  return { page: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<{ page: PageId; sectionId?: string }>(() => parseHash());
  const [showIntro, setShowIntro] = useState(true);
  const handleIntroComplete = useCallback(() => setShowIntro(false), []);

  const handleNavigate = useCallback((page: PageId, sectionId?: string) => {
    setRoute({ page, sectionId });
    const nextHash = sectionId ? `#${page}/${sectionId}` : page === 'home' ? '' : `#${page}`;
    if (nextHash) {
      window.history.pushState(null, '', nextHash);
    } else {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      setRoute(next);
      if (!next.sectionId) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('popstate', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('popstate', onHashChange);
    };
  }, []);

  const renderPage = () => {
    switch (route.page) {
      case 'services':
        return <ServicesPage onNavigate={handleNavigate} focusSection={route.sectionId} />;
      case 'systems':
        return <SystemsPage onNavigate={handleNavigate} />;
      case 'projects':
        return <ProjectsPage onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage />;
      case 'home':
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {showIntro && <IntroSplash onComplete={handleIntroComplete} />}
      </AnimatePresence>

      <ScrollProgressRail />

      <div className="min-h-screen flex flex-col bg-[#F4F6F3] text-[#111111]">
        <Header currentPage={route.page} onNavigate={handleNavigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={route.page}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: ARCH_EASE }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>

      <FloatingRequestWidget />
    </MotionConfig>
  );
}
