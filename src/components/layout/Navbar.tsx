import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, RoutePath, SITE_CONFIG } from '@/src/config/site';
import { useTheme } from '@/src/context/ThemeContext';
import { OdoWordmark } from '@/src/components/brand/OdoBrand';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: RoutePath | string) => void;
  onOpenDownload: () => void;
}

export function Navbar({ currentPath, onNavigate, onOpenDownload }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLink = (path: RoutePath) => {
    setMenuOpen(false);
    onNavigate(path);
  };

  const handleThemeToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  };

  return (
    <header className="relative z-40 w-full flex justify-center pt-4 sm:pt-6 px-3 sm:px-6">
      <div className="relative w-full max-w-[780px] flex items-center gap-3 bg-white/92 dark:bg-[#141417]/90 backdrop-blur-md rounded-full border border-black/[0.08] dark:border-white/[0.12] shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_10px_36px_rgba(0,0,0,0.45)] pl-2.5 pr-2 py-2">
        {/* Zone 1: Brand lockup */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLink('/');
          }}
          className="inline-flex items-center pl-0.5 whitespace-nowrap shrink-0 focus-visible:rounded-full"
          aria-label="odo home"
        >
          <OdoWordmark tileSize={28} />
        </a>

        {/* Zone 2: Clean centered single-line links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center justify-center flex-1 gap-6 text-[14px] font-medium"
        >
          {NAV_LINKS.map((link) => {
            const active = currentPath === link.path;
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(link.path);
                }}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'text-foreground'
                    : 'text-foreground/60 hover:text-foreground'
                }`}
              >
                {active && (
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#426DF5]"
                    aria-hidden="true"
                  />
                )}
                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle + Download pill with circular chevron */}
        <div className="ml-auto flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleThemeToggle}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-foreground/65 hover:text-foreground hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenDownload}
            className="inline-flex items-center gap-2.5 bg-[#426DF5] hover:bg-[#355CE0] text-white rounded-full pl-4 pr-1.5 py-1.5 text-[13.5px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="hidden sm:inline">Download</span>
            <span className="sm:hidden">Get Odo</span>
            <span className="w-6 h-6 rounded-full bg-white/20 inline-flex items-center justify-center">
              <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="md:hidden w-9 h-9 rounded-full inline-flex items-center justify-center text-foreground hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden absolute top-full left-0 right-0 mt-2.5 bg-white dark:bg-[#161619] rounded-2xl border border-black/[0.08] dark:border-white/[0.12] shadow-xl p-3 z-50"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
                {NAV_LINKS.map((link) => {
                  const active = currentPath === link.path;
                  return (
                    <a
                      key={link.path}
                      href={link.path}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLink(link.path);
                      }}
                      className={`px-3.5 py-2.5 rounded-xl text-[15px] font-medium flex items-center justify-between transition-colors ${
                        active
                          ? 'bg-selection text-[#426DF5]'
                          : 'text-foreground/75 hover:bg-muted/70 hover:text-foreground'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="w-4 h-4 opacity-50" />
                    </a>
                  );
                })}
              </nav>
              <p className="mt-3 pt-3 px-3.5 border-t border-border text-[12.5px] text-muted-foreground">
                {SITE_CONFIG.tagline}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
