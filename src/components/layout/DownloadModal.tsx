import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Bookmark,
  Check,
  Copy,
  Download,
  ExternalLink,
  MessageSquareHeart,
  Share2,
  X,
} from 'lucide-react';
import {
  DOWNLOAD_TARGETS,
  DesktopOS,
  DesktopPlatform,
  DownloadTarget,
  SITE_CONFIG,
} from '@/src/config/site';
import { OdoGlyph } from '@/src/components/brand/OdoBrand';

interface DownloadModalProps {
  open: boolean;
  onClose: () => void;
  onNavigateBeta: () => void;
  onNavigateFeedback?: () => void;
}

const OS_TABS: Array<{ id: DesktopOS; label: string }> = [
  { id: 'macos', label: 'macOS' },
  { id: 'windows', label: 'Windows' },
  { id: 'linux', label: 'Linux' },
];

function detectOS(): DesktopOS {
  if (typeof navigator === 'undefined') return 'macos';
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('win')) return 'windows';
  if (ua.includes('linux')) return 'linux';
  return 'macos';
}

function defaultTargetForOS(os: DesktopOS): DesktopPlatform {
  const match = DOWNLOAD_TARGETS.find((t) => t.os === os && t.recommended);
  return match?.id ?? DOWNLOAD_TARGETS[0].id;
}

function getInstallSteps(target: DownloadTarget): { steps: string[]; tip: string } {
  if (target.os === 'macos') {
    return {
      steps: [
        `Open ${target.fileName} from your Downloads folder.`,
        'Drag the Odo Notes icon into your Applications folder.',
        'Launch Odo Notes and start writing — no sign-up needed.',
      ],
      tip: 'First open on macOS beta: if warned about an unverified developer, right-click the app and choose Open.',
    };
  }
  if (target.os === 'windows') {
    return {
      steps: [
        `Run ${target.fileName} once the download finishes.`,
        'Follow the quick setup steps on your screen.',
        'Open Odo Notes and start writing — no account needed.',
      ],
      tip: 'If Windows SmartScreen appears for the beta installer, choose More info → Run anyway.',
    };
  }
  if (target.format === '.AppImage') {
    return {
      steps: [
        'Allow the downloaded .AppImage file to run as a program.',
        'Double-click the file to launch Odo Notes right away.',
        'Start writing — everything stays saved on your computer.',
      ],
      tip: 'You can also run: chmod +x ' + target.fileName,
    };
  }
  return {
    steps: [
      `Install ${target.fileName} with your software installer.`,
      'Open Odo Notes from your apps menu.',
      'Start writing — every note stays private on your computer.',
    ],
    tip: 'Prefer zero-install? Switch back to try the portable .AppImage version.',
  };
}

export function DownloadModal({
  open,
  onClose,
  onNavigateBeta,
  onNavigateFeedback,
}: DownloadModalProps) {
  const [activeOS, setActiveOS] = useState<DesktopOS>(detectOS);
  const [selectedId, setSelectedId] = useState<DesktopPlatform>(() =>
    defaultTargetForOS(detectOS())
  );
  const [copiedKey, setCopiedKey] = useState<'download' | 'site' | null>(null);
  const [startedTarget, setStartedTarget] = useState<DownloadTarget | null>(null);

  const osTargets = useMemo(
    () => DOWNLOAD_TARGETS.filter((t) => t.os === activeOS),
    [activeOS]
  );

  const selected =
    DOWNLOAD_TARGETS.find((t) => t.id === selectedId) ?? osTargets[0] ?? DOWNLOAD_TARGETS[0];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleClose = () => {
    onClose();
    window.setTimeout(() => setStartedTarget(null), 260);
  };

  const handleOSChange = (os: DesktopOS) => {
    setActiveOS(os);
    setSelectedId(defaultTargetForOS(os));
  };

  const handleCopy = async (text: string, key: 'download' | 'site') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard may be restricted in some preview contexts
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2200);
  };

  const isMacUser = activeOS === 'macos';
  const bookmarkShortcut = isMacUser ? '⌘ + D' : 'Ctrl + D';

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/45 backdrop-blur-sm"
            onClick={handleClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="relative z-10 w-full max-w-[540px] max-h-[90vh] overflow-y-auto no-scrollbar rounded-[28px] border border-border bg-card odo-float-shadow"
          >
            <AnimatePresence mode="wait">
              {startedTarget ? (
                /* ─── Warm, memorable post-download experience ─── */
                <motion.div
                  key="post-download"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Soft grainy atmospheric celebration banner */}
                  <div className="relative overflow-hidden px-6 sm:px-8 pt-7 pb-7 border-b border-border">
                    <div aria-hidden="true" className="absolute inset-0 atmo-blue" />
                    <div aria-hidden="true" className="absolute inset-0 atmo-grain" />

                    <button
                      type="button"
                      onClick={handleClose}
                      aria-label="Close download window"
                      className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/70 dark:bg-black/25 backdrop-blur-sm inline-flex items-center justify-center text-foreground/75 hover:text-foreground hover:bg-white dark:hover:bg-black/40 transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    <div className="relative z-10 flex flex-col items-center text-center space-y-4 pt-1">
                      <motion.div
                        initial={{ scale: 0.85, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 280, damping: 20, delay: 0.06 }}
                        className="relative"
                      >
                        <OdoGlyph size={58} className="shadow-[0_14px_34px_rgba(66,109,245,0.28)]" />
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 360, damping: 22, delay: 0.18 }}
                          className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#22C55E] text-white border-2 border-white dark:border-[#121215] inline-flex items-center justify-center shadow-sm"
                        >
                          <Check className="w-3.5 h-3.5" strokeWidth={3} />
                        </motion.span>
                      </motion.div>

                      <div className="space-y-1.5">
                        <h2
                          id="download-modal-title"
                          className="text-[28px] sm:text-[32px] font-medium tracking-[-0.03em] leading-[1.08] text-foreground"
                        >
                          Your download has{' '}
                          <span className="font-serif italic font-normal text-[#426DF5]">
                            begun
                          </span>
                          .
                        </h2>
                        <p className="text-[13.5px] text-foreground/70">
                          {startedTarget.fileName}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-3 text-[12.5px]">
                        <a
                          href={startedTarget.url}
                          download={startedTarget.fileName}
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[#426DF5] hover:underline underline-offset-4"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download again</span>
                        </a>
                        <span className="text-foreground/30">·</span>
                        <button
                          type="button"
                          onClick={() => setStartedTarget(null)}
                          className="inline-flex items-center gap-1 text-foreground/70 hover:text-foreground transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Other versions</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Quick setup + "Stay close" memory cues */}
                  <div className="p-6 sm:p-8 space-y-5">
                    {(() => {
                      const info = getInstallSteps(startedTarget);
                      return (
                        <div className="rounded-2xl border border-border bg-muted/35 p-4 sm:p-5 space-y-3">
                          <div className="text-[12.5px] font-semibold text-foreground">
                            Quick start
                          </div>
                          <ol className="space-y-2.5 text-[13.5px] leading-[1.5] text-foreground/85">
                            {info.steps.map((step, idx) => (
                              <li key={step} className="flex items-start gap-2.5">
                                <span className="mt-0.5 w-5 h-5 rounded-full bg-card border border-border text-[11px] font-semibold text-foreground inline-flex items-center justify-center shrink-0 tabular-nums">
                                  {idx + 1}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                          <p className="text-[12px] leading-[1.55] text-muted-foreground pt-1 border-t border-border/70">
                            {info.tip}
                          </p>
                        </div>
                      );
                    })()}

                    {/* Keep Odo close after downloading */}
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 text-[12.5px]">
                        <span className="font-semibold text-foreground">
                          Keep us close for updates
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-muted-foreground text-[12px]">
                          <Bookmark className="w-3 h-3" />
                          <span>
                            Press <kbd className="font-mono text-foreground/85">{bookmarkShortcut}</kbd>
                          </span>
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              typeof window !== 'undefined' ? window.location.origin : '',
                              'site'
                            )
                          }
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-border bg-background hover:bg-muted/70 text-[12.5px] font-medium text-foreground transition-colors cursor-pointer"
                        >
                          {copiedKey === 'site' ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#22C55E]" />
                              <span>Link copied</span>
                            </>
                          ) : (
                            <>
                              <Share2 className="w-3.5 h-3.5" />
                              <span>Share site</span>
                            </>
                          )}
                        </button>

                        <a
                          href={SITE_CONFIG.githubIssuesUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-border bg-background hover:bg-muted/70 text-[12.5px] font-medium text-foreground transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Releases</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => {
                            handleClose();
                            (onNavigateFeedback ?? onNavigateBeta)();
                          }}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-border bg-background hover:bg-muted/70 text-[12.5px] font-medium text-foreground transition-colors cursor-pointer"
                        >
                          <MessageSquareHeart className="w-3.5 h-3.5" />
                          <span>Send feedback</span>
                        </button>
                      </div>
                    </div>

                    {/* Signature quiet farewell whisper */}
                    <div className="pt-3 border-t border-border text-center space-y-0.5">
                      <div className="font-serif italic text-[19px] text-foreground">
                        {SITE_CONFIG.closingLine}
                      </div>
                      <p className="text-[12.5px] text-muted-foreground">
                        {SITE_CONFIG.closingSub}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                /* ─── Clean OS-grouped installer picker ─── */
                <motion.div
                  key="picker"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="p-6 sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3.5">
                      <OdoGlyph size={42} />
                      <div>
                        <h2
                          id="download-modal-title"
                          className="text-[20px] font-bold tracking-tight text-foreground"
                        >
                          Download Odo Notes
                        </h2>
                        <p className="text-[13.5px] text-muted-foreground">
                          {SITE_CONFIG.versionTag} · Free desktop beta, no account needed
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleClose}
                      aria-label="Close download window"
                      className="w-9 h-9 rounded-full inline-flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* OS segmented switcher */}
                  <div
                    role="tablist"
                    aria-label="Operating system"
                    className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-muted/70 border border-border mb-4"
                  >
                    {OS_TABS.map((tab) => {
                      const active = tab.id === activeOS;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => handleOSChange(tab.id)}
                          className={`relative py-2 rounded-xl text-[13.5px] font-medium transition-colors cursor-pointer ${
                            active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="download-os-pill"
                              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                              className="absolute inset-0 rounded-xl bg-card border border-border shadow-xs"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Format options for active OS */}
                  <div
                    className="space-y-2 mb-6"
                    role="radiogroup"
                    aria-label={`Choose ${activeOS} installer`}
                  >
                    {osTargets.map((target) => {
                      const active = target.id === selected.id;
                      return (
                        <button
                          key={target.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setSelectedId(target.id)}
                          className={`w-full text-left rounded-2xl border px-4 py-3.5 transition-colors duration-150 cursor-pointer flex items-center justify-between gap-3 ${
                            active
                              ? 'border-[#426DF5]/60 bg-selection'
                              : 'border-border bg-background/60 hover:bg-muted/60'
                          }`}
                        >
                          <div className="min-w-0 space-y-0.5">
                            <div className="flex items-center flex-wrap gap-2">
                              <span className="text-[14.5px] font-semibold text-foreground">
                                {target.label}
                              </span>
                              <span className="text-[12px] font-mono text-muted-foreground">
                                {target.arch} · {target.format}
                              </span>
                            </div>
                            <div className="text-[12.5px] text-muted-foreground truncate">
                              {target.requirements}
                            </div>
                          </div>
                          <span
                            className={`w-5 h-5 rounded-full border inline-flex items-center justify-center shrink-0 transition-colors ${
                              active
                                ? 'bg-[#426DF5] border-[#426DF5] text-white'
                                : 'border-border bg-card'
                            }`}
                          >
                            {active && <Check className="w-3 h-3" strokeWidth={3} />}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Primary download + copy direct link */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={selected.url}
                        download={selected.fileName}
                        rel="noopener noreferrer"
                        onClick={() => setStartedTarget(selected)}
                        className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#426DF5] text-white text-[14.5px] font-medium hover:bg-[#355CE0] transition-all duration-150 hover:-translate-y-[1px] active:translate-y-0 cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download {selected.format}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(selected.url, 'download')}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full border border-border bg-background text-foreground text-[13.5px] font-medium hover:bg-muted transition-colors cursor-pointer"
                      >
                        {copiedKey === 'download' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#22C55E]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy link</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-muted-foreground">
                      <span>Saved privately on your computer</span>
                      <button
                        type="button"
                        onClick={() => {
                          handleClose();
                          onNavigateBeta();
                        }}
                        className="text-foreground hover:text-[var(--odo-accent)] underline underline-offset-4 cursor-pointer"
                      >
                        Beta notes
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
