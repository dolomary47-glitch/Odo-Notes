import { ReactNode, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Check, ChevronRight, Lock, Link2, PenLine, Sun, Moon } from 'lucide-react';
import { RoutePath } from '@/src/config/site';
import { useTheme } from '@/src/context/ThemeContext';
import { AtmosphereStage } from '@/src/components/layout/AtmosphereStage';
import { InteractiveHeroAppDemo } from '@/src/components/interactive/InteractiveHeroAppDemo';
import {
  InteractiveFocusModeReplica,
  InteractiveTemplatesReplica,
  LiveLinkGraphLab,
} from '@/src/components/interactive/InteractiveAppReplicas';
import { ClosingCta } from '@/src/components/layout/ClosingCta';

const CYCLING_WORDS = [
  { word: 'Write', accent: '#426DF5' },
  { word: 'Connect', accent: '#5B6CF0' },
  { word: 'Organize', accent: '#2E935A' },
  { word: 'Remember', accent: '#D87532' },
] as const;

interface HomePageProps {
  navbar: ReactNode;
  onNavigate: (path: RoutePath | string) => void;
  onOpenDownload: () => void;
}

export function HomePage({ navbar, onNavigate, onOpenDownload }: HomePageProps) {
  const { theme } = useTheme();
  const [wordIndex, setWordIndex] = useState(0);
  const [previewOverride, setPreviewOverride] = useState<'light' | 'dark' | null>(null);
  const activePreview = previewOverride ?? theme;

  // Subtle scroll-linked depth on the hero interactive app tray
  const heroScrollRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroScrollRef,
    offset: ['start start', 'end start'],
  });
  const trayY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const trayScale = useTransform(scrollYProgress, [0, 1], [1, 1.018]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let timer: number | undefined;
    const start = () => {
      timer = window.setInterval(() => {
        setWordIndex((i) => (i + 1) % CYCLING_WORDS.length);
      }, 2200);
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (timer) window.clearInterval(timer);
      } else {
        start();
      }
    };

    start();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      if (timer) window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const current = CYCLING_WORDS[wordIndex];

  const scrollToExplore = () => {
    const el = document.getElementById('explore');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-cream">
      {/* 1. Framed full-viewport grainy atmospheric hero */}
      <div ref={heroScrollRef}>
        <AtmosphereStage
          cycling
          activeToneIndex={wordIndex}
          navbar={navbar}
          notch
          className="flex flex-col justify-between min-h-[calc(100svh-24px)]"
        >
          {/* Subtle desktop-only floating note objects tucked in outer margins */}
          <div aria-hidden="true" className="hidden xl:block pointer-events-none select-none">
            <div className="hero-float-a absolute top-[20%] left-6 2xl:left-12 z-20 w-[164px] rounded-2xl bg-white/62 dark:bg-white/[0.07] backdrop-blur-md border border-white/75 dark:border-white/[0.12] shadow-[0_14px_38px_rgba(0,0,0,0.06)] p-3.5 text-left">
              <div className="flex items-center gap-2 mb-2.5">
                <span
                  className="w-2 h-2 rounded-full transition-colors duration-700"
                  style={{ backgroundColor: current.accent }}
                />
                <span className="text-[11.5px] font-medium text-foreground/75">Morning note</span>
              </div>
              <div className="space-y-1.5">
                <div className="h-1.5 w-4/5 rounded-full bg-foreground/15" />
                <div className="h-1.5 w-3/5 rounded-full bg-foreground/10" />
              </div>
            </div>

            <div className="hero-float-b absolute top-[23%] right-6 2xl:right-12 z-20 inline-flex items-center gap-2 rounded-full bg-white/68 dark:bg-white/[0.08] backdrop-blur-md border border-white/75 dark:border-white/[0.12] shadow-[0_14px_38px_rgba(0,0,0,0.06)] px-4 py-2 text-[12.5px] font-medium text-foreground/85">
              <Link2
                className="w-3.5 h-3.5 transition-colors duration-700"
                style={{ color: current.accent }}
              />
              <span>Reading list</span>
            </div>

            <div className="hero-float-c absolute top-[44%] right-9 2xl:right-16 z-20 w-[158px] rounded-2xl bg-white/60 dark:bg-white/[0.07] backdrop-blur-md border border-white/75 dark:border-white/[0.12] shadow-[0_14px_38px_rgba(0,0,0,0.06)] p-3.5 space-y-2 text-left">
              <div className="flex items-center gap-2 text-[11.5px] text-foreground/55">
                <span
                  className="w-3.5 h-3.5 rounded-[4px] inline-flex items-center justify-center text-white transition-colors duration-700"
                  style={{ backgroundColor: current.accent }}
                >
                  <Check className="w-2.5 h-2.5" strokeWidth={3} />
                </span>
                <span className="line-through">Write first draft</span>
              </div>
              <div className="flex items-center gap-2 text-[11.5px] text-foreground/80">
                <span className="w-3.5 h-3.5 rounded-[4px] border border-foreground/20 inline-block" />
                <span>Link related notes</span>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-8 pt-10 sm:pt-14 pb-8 text-center flex flex-col items-center">
            <div className="inline-flex items-center gap-2 bg-white/85 dark:bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-[13px] font-medium text-foreground border border-black/[0.06] dark:border-white/[0.12] shadow-sm">
              <span
                className="w-2 h-2 rounded-full transition-colors duration-700"
                style={{ backgroundColor: current.accent }}
                aria-hidden="true"
              />
              <span>Odo Notes · Desktop beta</span>
            </div>

            <h1
              className="mt-6 sm:mt-7 font-medium tracking-[-0.03em] leading-[1.02] text-foreground max-w-4xl"
              style={{ fontSize: 'clamp(42px, 7.6vw, 84px)' }}
            >
              <span className="inline-flex items-baseline justify-center min-h-[1.08em] overflow-visible">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={current.word}
                    initial={{ opacity: 0, y: '0.26em', filter: 'blur(10px)', scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
                    exit={{ opacity: 0, y: '-0.18em', filter: 'blur(8px)', scale: 0.98 }}
                    transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
                    className="font-serif italic font-normal inline-block pr-1 transition-colors duration-700"
                    style={{ color: current.accent }}
                  >
                    {current.word}
                  </motion.span>
                </AnimatePresence>
              </span>
              <br />
              <span>in a quiet space.</span>
            </h1>

            <p className="mt-5 sm:mt-6 max-w-[44ch] text-[15.5px] sm:text-[18px] leading-[1.6] text-foreground/70">
              A private desktop notebook where your thoughts stay calm, connected, and yours.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onOpenDownload}
                className="inline-flex items-center gap-3 bg-[#0B0F1A] dark:bg-white text-white dark:text-[#0B0F1A] rounded-full pl-6 pr-2 py-2 text-[14.5px] font-medium hover:opacity-92 transition-opacity cursor-pointer whitespace-nowrap"
              >
                <span>Download for desktop</span>
                <span className="w-7 h-7 rounded-full bg-white/15 dark:bg-black/10 inline-flex items-center justify-center">
                  <ChevronRight className="w-4 h-4" />
                </span>
              </button>
              <a
                href="/features"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/features');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-[14.5px] font-medium text-foreground/80 hover:text-foreground transition-colors whitespace-nowrap"
              >
                <span>See features</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Interactive Odo Notes desktop app demo inside frosted hero tray */}
          <motion.div
            style={{ y: trayY, scale: trayScale }}
            className="relative z-10 w-full max-w-[1040px] mx-auto px-3 sm:px-6 -mb-8 sm:-mb-12 will-change-transform"
          >
            <div className="rounded-t-[24px] sm:rounded-t-[28px] bg-white/55 dark:bg-white/[0.06] backdrop-blur-md border border-b-0 border-white/70 dark:border-white/[0.12] p-2.5 sm:p-4 shadow-[0_-4px_40px_rgba(0,0,0,0.06)]">
              <div className="flex items-center justify-between gap-3 px-2 pb-2.5 text-[12px] text-foreground/65">
                <span className="font-medium truncate">
                  Try Odo Notes right here · Click, search, or write
                </span>
                <div
                  className="inline-flex items-center gap-1 p-0.5 rounded-full bg-black/[0.06] dark:bg-white/[0.1] shrink-0"
                  role="tablist"
                  aria-label="Preview light or dark mode"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activePreview === 'light'}
                    onClick={() => setPreviewOverride('light')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11.5px] font-medium transition-colors cursor-pointer ${
                      activePreview === 'light'
                        ? 'bg-white text-[#0D0D0C] shadow-sm'
                        : 'text-foreground/65 hover:text-foreground'
                    }`}
                  >
                    <Sun className="w-3 h-3" />
                    <span>Light</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activePreview === 'dark'}
                    onClick={() => setPreviewOverride('dark')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11.5px] font-medium transition-colors cursor-pointer ${
                      activePreview === 'dark'
                        ? 'bg-[#161619] text-white shadow-sm'
                        : 'text-foreground/65 hover:text-foreground'
                    }`}
                  >
                    <Moon className="w-3 h-3" />
                    <span>Dark</span>
                  </button>
                </div>
              </div>

              <InteractiveHeroAppDemo
                mode={activePreview}
                onToggleMode={(next) => setPreviewOverride(next)}
              />
            </div>
          </motion.div>
        </AtmosphereStage>
      </div>

      {/* 2. Calm cream numbers strip beneath the S-notch */}
      <section id="explore" className="mx-auto max-w-[1180px] px-5 sm:px-8 pt-6 pb-20 sm:pb-28 scroll-mt-10">
        <div className="flex justify-end mb-8 -mt-4 sm:-mt-10 relative z-30">
          <button
            type="button"
            onClick={scrollToExplore}
            className="inline-flex items-center gap-1.5 text-[13.5px] text-foreground/50 hover:text-foreground transition-colors cursor-pointer"
          >
            <ArrowDown className="w-3.5 h-3.5" />
            <span>Scroll to explore</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-4 space-y-2">
            <h2 className="text-[28px] sm:text-[32px] font-medium tracking-[-0.025em] leading-[1.15] text-foreground">
              Made for calm,
              <br />
              private thinking.
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-1">
              <div className="text-[42px] sm:text-[52px] font-medium tracking-[-0.03em] leading-none text-foreground tabular-nums">
                6
              </div>
              <div className="text-[14.5px] text-muted-foreground">Starter templates</div>
            </div>
            <div className="space-y-1">
              <div className="text-[42px] sm:text-[52px] font-medium tracking-[-0.03em] leading-none text-foreground tabular-nums">
                8
              </div>
              <div className="text-[14.5px] text-muted-foreground">Color accents</div>
            </div>
            <div className="space-y-1 col-span-2 sm:col-span-1">
              <div className="text-[42px] sm:text-[52px] font-medium tracking-[-0.03em] leading-none text-foreground tabular-nums">
                50
              </div>
              <div className="text-[14.5px] text-muted-foreground">Saved drafts per note</div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="hairline-rule" />
      </div>

      {/* 3. Three quiet everyday pillars */}
      <section className="mx-auto max-w-[1180px] px-5 sm:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-3">
            <PenLine className="w-5 h-5 text-[#426DF5]" strokeWidth={1.8} />
            <h3 className="text-[20px] font-medium tracking-tight text-foreground">
              Open and write
            </h3>
            <p className="text-[15.5px] leading-[1.65] text-muted-foreground">
              A clean page that saves quietly as you type.
            </p>
          </div>
          <div className="space-y-3">
            <Link2 className="w-5 h-5 text-[#426DF5]" strokeWidth={1.8} />
            <h3 className="text-[20px] font-medium tracking-tight text-foreground">
              Connect ideas naturally
            </h3>
            <p className="text-[15.5px] leading-[1.65] text-muted-foreground">
              Link notes together and see how they relate at a glance.
            </p>
          </div>
          <div className="space-y-3">
            <Lock className="w-5 h-5 text-[#426DF5]" strokeWidth={1.8} />
            <h3 className="text-[20px] font-medium tracking-tight text-foreground">
              Yours, on your computer
            </h3>
            <p className="text-[15.5px] leading-[1.65] text-muted-foreground">
              No account, no cloud, and nothing leaves your desk.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Living "try it right here" Knowledge Graph chapter */}
      <section id="live-graph-section" className="px-2.5 sm:px-4 pb-20 sm:pb-28 scroll-mt-8">
        <div className="relative rounded-[24px] sm:rounded-[32px] overflow-hidden border border-black/[0.06] dark:border-white/[0.08]">
          <div aria-hidden="true" className="absolute inset-0 atmo-periwinkle" />
          <div aria-hidden="true" className="absolute inset-0 atmo-grain" />
          <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-10 py-16 sm:py-24 space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-[clamp(2.1rem,3.8vw,3.1rem)] font-medium tracking-[-0.03em] leading-[1.06] text-foreground">
                Watch ideas{' '}
                <span className="font-serif italic font-normal">connect</span>.
              </h2>
              <p className="text-[16.5px] leading-[1.6] text-foreground/72 max-w-[50ch]">
                Link a note below and watch the Knowledge Graph respond immediately.
              </p>
            </div>

            <LiveLinkGraphLab />

            <div className="pt-1">
              <a
                href="/features#connections"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/features#connections');
                }}
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-foreground hover:text-[#426DF5] transition-colors"
              >
                <span>Explore all features</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive Note Templates chapter */}
      <section className="mx-auto max-w-[1160px] px-5 sm:px-8 pb-20 sm:pb-28 space-y-10">
        <div className="max-w-2xl space-y-2.5">
          <h2 className="text-[clamp(2rem,3.5vw,2.9rem)] font-medium tracking-[-0.03em] leading-[1.08] text-foreground">
            Start with a{' '}
            <span className="font-serif italic font-normal">head start</span>.
          </h2>
          <p className="text-[16px] leading-[1.6] text-muted-foreground max-w-[46ch]">
            Six simple templates ready whenever you don&apos;t want a blank page.
          </p>
        </div>

        <InteractiveTemplatesReplica />
      </section>

      {/* 6. Serene interactive Focus Mode chapter */}
      <section className="px-2.5 sm:px-4 pb-20 sm:pb-28">
        <div className="relative rounded-[24px] sm:rounded-[32px] overflow-hidden border border-black/[0.06] dark:border-white/[0.08]">
          <div aria-hidden="true" className="absolute inset-0 atmo-sage" />
          <div aria-hidden="true" className="absolute inset-0 atmo-grain" />
          <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-10 py-16 sm:py-24 space-y-10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-[clamp(2.1rem,3.8vw,3.1rem)] font-medium tracking-[-0.03em] leading-[1.06] text-foreground">
                Room to{' '}
                <span className="font-serif italic font-normal">just write</span>.
              </h2>
              <p className="text-[16.5px] leading-[1.6] text-foreground/72 max-w-[48ch]">
                Hide every menu with one click and keep only your words on screen.
              </p>
            </div>

            <InteractiveFocusModeReplica />
          </div>
        </div>
      </section>

      {/* 7. Luminous closing invitation */}
      <ClosingCta
        onOpenDownload={onOpenDownload}
        onNavigateBeta={() => onNavigate('/beta')}
      />
    </div>
  );
}
