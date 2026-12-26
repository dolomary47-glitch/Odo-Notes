import { ReactNode, useEffect, useState } from 'react';
import { FEATURE_CATEGORIES } from '@/src/data/odoData';
import { RoutePath } from '@/src/config/site';
import { AtmosphereStage } from '@/src/components/layout/AtmosphereStage';
import {
  AudioWaveformDiagram,
  OrganizationDiagram,
  PersonalizationStrip,
  RichMarkdownToggleDiagram,
  VersionTimelineDiagram,
} from '@/src/components/diagrams/EditorialDiagrams';
import {
  InteractiveFocusModeReplica,
  InteractiveTemplatesReplica,
  LiveLinkGraphLab,
} from '@/src/components/interactive/InteractiveAppReplicas';
import { ClosingCta } from '@/src/components/layout/ClosingCta';

interface FeaturesPageProps {
  navbar: ReactNode;
  onNavigate: (path: RoutePath | string) => void;
  onOpenDownload: () => void;
}

export function FeaturesPage({ navbar, onNavigate, onOpenDownload }: FeaturesPageProps) {
  const [activeSection, setActiveSection] = useState<string>('writing');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );
    FEATURE_CATEGORIES.forEach((cat) => {
      const el = document.getElementById(cat.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const jumpTo = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-cream">
      <AtmosphereStage tone="blue" navbar={navbar} notch>
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 text-center space-y-5">
          <div className="inline-flex items-center gap-2 bg-white/85 dark:bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-[13px] font-medium text-foreground border border-black/[0.06] dark:border-white/[0.12]">
            Everything inside Odo Notes
          </div>
          <h1
            className="mx-auto max-w-3xl font-medium tracking-[-0.03em] leading-[1.04] text-foreground"
            style={{ fontSize: 'clamp(38px, 6.2vw, 70px)' }}
          >
            Everything you need.
            <br />
            <span className="font-serif italic font-normal text-[#426DF5]">Nothing</span> in the way.
          </h1>
          <p className="mx-auto max-w-[44ch] text-[16px] sm:text-[18px] leading-[1.6] text-foreground/70">
            Simple tools to capture thoughts, connect ideas, and stay focused.
          </p>
        </div>
      </AtmosphereStage>

      {/* Clean category anchor strip */}
      <div className="sticky top-0 z-30 bg-cream/90 backdrop-blur-md border-b border-border">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8 py-3 flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto no-scrollbar">
          {FEATURE_CATEGORIES.map((cat) => {
            const active = activeSection === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => jumpTo(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#426DF5] text-white'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/70'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 py-20 sm:py-28 space-y-24 sm:space-y-32">
        <section id="writing" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-[30px] sm:text-[34px] font-medium tracking-[-0.025em] leading-[1.12] text-foreground">
              Write cleanly, save{' '}
              <span className="font-serif italic font-normal">automatically</span>.
            </h2>
            <p className="text-[16px] leading-[1.7] text-muted-foreground">
              Format with headings, checklists, highlights, and tables — or switch to plain text
              anytime. Every change saves quietly on its own.
            </p>
          </div>
          <div className="lg:col-span-7">
            <RichMarkdownToggleDiagram />
          </div>
        </section>

        <section id="connections" className="scroll-mt-24 space-y-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-[30px] sm:text-[36px] font-medium tracking-[-0.025em] leading-[1.1] text-foreground">
              Connect ideas as you{' '}
              <span className="font-serif italic font-normal">write</span>.
            </h2>
            <p className="text-[16px] leading-[1.65] text-muted-foreground">
              Type <span className="font-mono text-[14px] text-foreground">[[</span> to link two
              notes together and watch your Knowledge Graph update live.
            </p>
          </div>
          <LiveLinkGraphLab />
        </section>

        <section id="stats" className="scroll-mt-24 rounded-3xl border border-border bg-card p-8 sm:p-12 max-w-3xl mx-auto text-center space-y-3">
          <h2 className="text-[28px] sm:text-[32px] font-medium tracking-[-0.025em] text-foreground">
            Gentle writing{' '}
            <span className="font-serif italic font-normal">progress</span>.
          </h2>
          <p className="text-[16px] leading-[1.7] text-muted-foreground max-w-[52ch] mx-auto">
            See simple totals for words, notes, and active days across the year — built to
            encourage steady writing, never to nag you.
          </p>
        </section>

        <section id="organizing" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 lg:order-2 space-y-4">
            <h2 className="text-[30px] sm:text-[34px] font-medium tracking-[-0.025em] leading-[1.12] text-foreground">
              Find anything in{' '}
              <span className="font-serif italic font-normal">seconds</span>.
            </h2>
            <p className="text-[16px] leading-[1.7] text-muted-foreground">
              Keep things tidy with folders, color tags, favorites, and instant search across your
              whole notebook.
            </p>
          </div>
          <div className="lg:col-span-7 lg:order-1">
            <OrganizationDiagram />
          </div>
        </section>

        <section id="history" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-[30px] sm:text-[34px] font-medium tracking-[-0.025em] leading-[1.12] text-foreground">
              Never lose a good{' '}
              <span className="font-serif italic font-normal">draft</span>.
            </h2>
            <p className="text-[16px] leading-[1.7] text-muted-foreground">
              Up to 50 saved versions per note. Restore an older draft anytime without overwriting
              what you have now.
            </p>
          </div>
          <div className="lg:col-span-7">
            <VersionTimelineDiagram />
          </div>
        </section>

        <section id="voice" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 lg:order-2 space-y-4">
            <h2 className="text-[30px] sm:text-[34px] font-medium tracking-[-0.025em] leading-[1.12] text-foreground">
              Photos, audio, and{' '}
              <span className="font-serif italic font-normal">voice</span>.
            </h2>
            <p className="text-[16px] leading-[1.7] text-muted-foreground">
              Drop images or voice memos right into any note, listen back with speed controls, or
              dictate where your cursor sits.
            </p>
          </div>
          <div className="lg:col-span-7 lg:order-1">
            <AudioWaveformDiagram />
          </div>
        </section>

        <section id="focus" className="scroll-mt-24 space-y-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-[30px] sm:text-[36px] font-medium tracking-[-0.025em] leading-[1.1] text-foreground">
              Focus and make it{' '}
              <span className="font-serif italic font-normal">yours</span>.
            </h2>
            <p className="text-[16px] leading-[1.65] text-muted-foreground">
              Clear away the sidebar for quiet writing, then pick light or dark mode and your
              favorite color accents.
            </p>
          </div>
          <InteractiveFocusModeReplica />
          <div className="pt-2">
            <PersonalizationStrip />
          </div>
        </section>

        <section id="templates" className="scroll-mt-24 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-[30px] sm:text-[36px] font-medium tracking-[-0.025em] leading-[1.1] text-foreground">
              Six starter{' '}
              <span className="font-serif italic font-normal">templates</span>.
            </h2>
            <p className="text-[16px] leading-[1.65] text-muted-foreground">
              Pick a ready-made shape, or always start from a blank sheet.
            </p>
          </div>
          <InteractiveTemplatesReplica />
        </section>
      </div>

      <ClosingCta
        heading="Try it on your computer."
        onOpenDownload={onOpenDownload}
        onNavigateBeta={() => onNavigate('/beta')}
      />
    </div>
  );
}
