import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ROUTE_META, RoutePath } from '@/src/config/site';
import { ThemeProvider } from '@/src/context/ThemeContext';
import { Navbar } from '@/src/components/layout/Navbar';
import { Footer } from '@/src/components/layout/Footer';
import { DownloadModal } from '@/src/components/layout/DownloadModal';
import { HomePage } from '@/src/pages/HomePage';
import { FeaturesPage } from '@/src/pages/FeaturesPage';
import { BetaPage } from '@/src/pages/BetaPage';
import { AboutPage } from '@/src/pages/AboutPage';
import { FaqPage } from '@/src/pages/FaqPage';
import { PrivacyPage } from '@/src/pages/PrivacyPage';
import { LegalPage } from '@/src/pages/LegalPage';
import { NotFoundPage } from '@/src/pages/NotFoundPage';
import { ODO_EASE } from '@/src/components/motion/Reveal';

const VALID_ROUTES = new Set<string>(['/', '/features', '/beta', '/about', '/faq', '/privacy', '/legal']);

function normalizePath(raw: string): string {
  return raw.replace(/\/+$/, '') || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return normalizePath(window.location.pathname);
  });
  const [downloadOpen, setDownloadOpen] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const meta = VALID_ROUTES.has(currentPath)
      ? ROUTE_META[currentPath as RoutePath]
      : ROUTE_META['/404'];
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);
  }, [currentPath]);

  const navigate = useCallback(
    (target: RoutePath | string) => {
      const [pathPart, hashPart] = target.split('#');
      const nextPath = normalizePath(pathPart || '/');

      if (nextPath !== currentPath) {
        window.history.pushState({}, '', target);
        setCurrentPath(nextPath);
        if (hashPart) {
          window.setTimeout(() => {
            const el = document.getElementById(hashPart);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 220);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (hashPart) {
        const el = document.getElementById(hashPart);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [currentPath]
  );

  const navbar = (
    <Navbar
      currentPath={currentPath}
      onNavigate={navigate}
      onOpenDownload={() => setDownloadOpen(true)}
    />
  );

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return (
          <HomePage
            navbar={navbar}
            onNavigate={navigate}
            onOpenDownload={() => setDownloadOpen(true)}
          />
        );
      case '/features':
        return (
          <FeaturesPage
            navbar={navbar}
            onNavigate={navigate}
            onOpenDownload={() => setDownloadOpen(true)}
          />
        );
      case '/beta':
        return <BetaPage navbar={navbar} onOpenDownload={() => setDownloadOpen(true)} />;
      case '/about':
        return (
          <AboutPage
            navbar={navbar}
            onNavigate={navigate}
            onOpenDownload={() => setDownloadOpen(true)}
          />
        );
      case '/faq':
        return <FaqPage navbar={navbar} onNavigate={navigate} />;
      case '/privacy':
        return <PrivacyPage navbar={navbar} onNavigate={navigate} />;
      case '/legal':
        return <LegalPage navbar={navbar} onNavigate={navigate} />;
      default:
        return (
          <NotFoundPage
            navbar={navbar}
            onGoHome={() => navigate('/')}
            onOpenDownload={() => setDownloadOpen(true)}
          />
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <div className="min-h-screen flex flex-col bg-frame text-foreground">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#426DF5] focus:text-white focus:text-sm"
          >
            Skip to content
          </a>

          <main id="main-content" className="flex-1 flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPath}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: ODO_EASE }}
                className="flex-1 flex flex-col"
              >
                {renderPage()}
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer
            onNavigate={navigate}
            onOpenDownload={() => setDownloadOpen(true)}
          />

          <DownloadModal
            open={downloadOpen}
            onClose={() => setDownloadOpen(false)}
            onNavigateBeta={() => navigate('/beta#limitations')}
            onNavigateFeedback={() => navigate('/beta#feedback')}
          />
        </div>
      </ThemeProvider>
    </MotionConfig>
  );
}
