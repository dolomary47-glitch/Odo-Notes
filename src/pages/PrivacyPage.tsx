import { ReactNode } from 'react';
import { ArrowRight, HardDrive, ShieldCheck, UserX } from 'lucide-react';
import { RoutePath, SITE_CONFIG } from '@/src/config/site';
import { AtmosphereStage } from '@/src/components/layout/AtmosphereStage';

interface PrivacyPageProps {
  navbar: ReactNode;
  onNavigate: (path: RoutePath | string) => void;
}

const HIGHLIGHTS = [
  {
    icon: HardDrive,
    title: 'Saved on your device',
    body: 'Every note lives privately on your own computer — never uploaded to a cloud server.',
  },
  {
    icon: UserX,
    title: 'No account needed',
    body: 'No sign-ups, no passwords, and no profile built around your writing.',
  },
  {
    icon: ShieldCheck,
    title: 'No ad tracking',
    body: 'This site uses no advertising trackers, pop-ups, or invasive analytics.',
  },
];

const SECTIONS = [
  {
    title: '1. Your notes in the desktop app',
    paragraphs: [
      'Odo Notes is built local-first. Your notes, folders, tags, favorites, Trash items, attachments, and saved version history are stored directly on your computer. There is no cloud sync during the beta, so we cannot read, browse, or access your writing.',
    ],
  },
  {
    title: '2. This website',
    paragraphs: [
      'This site does not set advertising cookies or run third-party analytics trackers. The only detail stored in your browser is your light or dark appearance preference so the site stays comfortable when you return.',
      'The interactive app, Knowledge Graph, templates, and Focus Mode previews on this website run strictly inside your browser tab. Anything you type inside those demos is cleared when you refresh or leave the page.',
    ],
  },
  {
    title: '3. Downloads',
    paragraphs: [
      'Desktop installers for macOS, Windows, and Linux are served directly from GitHub Releases. When you download an installer, GitHub handles that download request according to its own privacy policy.',
    ],
  },
  {
    title: '4. Feedback, emails & GitHub issues',
    paragraphs: [
      `When you send a note through our Beta page, email ${SITE_CONFIG.feedbackEmail}, or submit an issue on GitHub, we receive only the information you choose to include (such as your message and optional reply email).`,
      'We use those messages solely to read your feedback, reply if you asked us to, and improve Odo Notes. We never sell, rent, or share your email address with marketers. Note that issues posted on GitHub are publicly visible under GitHub’s rules.',
    ],
  },
  {
    title: '5. Optional voice dictation',
    paragraphs: [
      'If you choose to connect an external speech-to-text service for dictation inside the app, your audio is processed by that provider under its own privacy terms. Dictation is strictly optional and only runs when you trigger it.',
    ],
  },
  {
    title: '6. Managing or deleting your information',
    paragraphs: [
      `Because your notes stay on your computer, you control them completely — export, back up, or delete them anytime. If you have emailed us feedback and would like that message deleted, write to ${SITE_CONFIG.feedbackEmail} and we will remove it promptly.`,
    ],
  },
  {
    title: '7. Updates to this policy',
    paragraphs: [
      'As Odo Notes grows beyond beta — for example, if optional cloud sync is ever introduced in the future — we will update this page clearly and revise the date at the top before any new data practice begins.',
    ],
  },
];

export function PrivacyPage({ navbar, onNavigate }: PrivacyPageProps) {
  return (
    <div className="bg-cream pb-24">
      <AtmosphereStage tone="sage" navbar={navbar} notch>
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 text-center space-y-5">
          <div className="inline-flex items-center gap-2 bg-white/85 dark:bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-[13px] font-medium text-foreground border border-black/[0.06] dark:border-white/[0.12]">
            Privacy · Updated December 2026
          </div>
          <h1
            className="mx-auto max-w-3xl font-medium tracking-[-0.03em] leading-[1.04] text-foreground"
            style={{ fontSize: 'clamp(38px, 6.2vw, 72px)' }}
          >
            Your notes stay{' '}
            <span className="font-serif italic font-normal text-[#2E935A]">yours</span>.
          </h1>
          <p className="mx-auto max-w-[46ch] text-[16px] sm:text-[18px] leading-[1.6] text-foreground/72">
            A plain-English explanation of what Odo Notes collects — and what it intentionally
            never touches.
          </p>
        </div>
      </AtmosphereStage>

      <div className="mx-auto max-w-[860px] px-5 sm:px-8 pt-16 space-y-14">
        {/* At a glance summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-card p-6 space-y-2.5"
              >
                <Icon className="w-5 h-5 text-[#2E935A]" strokeWidth={1.8} />
                <h2 className="text-[16px] font-semibold tracking-tight text-foreground">
                  {item.title}
                </h2>
                <p className="text-[14px] leading-[1.6] text-muted-foreground">{item.body}</p>
              </div>
            );
          })}
        </div>

        {/* Full plain-English policy */}
        <div className="rounded-3xl border border-border bg-card p-7 sm:p-11 space-y-9">
          {SECTIONS.map((section) => (
            <section key={section.title} className="space-y-2.5">
              <h2 className="text-[20px] font-semibold tracking-tight text-foreground">
                {section.title}
              </h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="text-[15.5px] leading-[1.72] text-muted-foreground">
                  {p}
                </p>
              ))}
            </section>
          ))}

          <div className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-0.5">
              <div className="text-[14px] font-medium text-foreground">Questions about privacy?</div>
              <a
                href={`mailto:${SITE_CONFIG.feedbackEmail}?subject=${encodeURIComponent('Privacy question — Odo Notes')}`}
                className="text-[14.5px] text-[#426DF5] hover:underline underline-offset-4"
              >
                {SITE_CONFIG.feedbackEmail}
              </a>
            </div>
            <a
              href="/legal"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/legal');
              }}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-foreground hover:text-[#426DF5] transition-colors"
            >
              <span>Read Legal &amp; Terms</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
