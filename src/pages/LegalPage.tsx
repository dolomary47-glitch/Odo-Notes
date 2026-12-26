import { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { RoutePath, SITE_CONFIG } from '@/src/config/site';
import { AtmosphereStage } from '@/src/components/layout/AtmosphereStage';

interface LegalPageProps {
  navbar: ReactNode;
  onNavigate: (path: RoutePath | string) => void;
}

const SECTIONS = [
  {
    title: '1. About the Odo Notes beta',
    paragraphs: [
      `Odo Notes (${SITE_CONFIG.versionTag}) is currently offered as a free public beta desktop application for macOS, Windows, and Linux. During beta, features, layouts, and compatibility may change as we refine the app based on real-world feedback.`,
    ],
  },
  {
    title: '2. You own everything you write',
    paragraphs: [
      'Every note, image, audio file, and attachment you create or store inside Odo Notes remains 100% yours. We claim no ownership or license over your writing, and because your notes stay on your device, we never see them.',
    ],
  },
  {
    title: '3. Permitted use',
    paragraphs: [
      'You are welcome to download and use Odo Notes for personal study, creative work, or everyday projects. Please do not redistribute modified installers presented as official Odo Notes releases, or misuse this website or its feedback channels.',
    ],
  },
  {
    title: '4. Beta software & backups',
    paragraphs: [
      'Odo Notes beta is provided “as is” without warranty of any kind, to the extent allowed by applicable law. Although version history and Trash help protect against everyday mistakes, we strongly recommend keeping regular backups of important notes using the app’s export tools or your computer’s backup software.',
    ],
  },
  {
    title: '5. Limitation of liability',
    paragraphs: [
      'To the maximum extent permitted by law, the makers of Odo Notes are not liable for indirect or incidental damages, including accidental data loss, arising from your use of the beta software or this website.',
    ],
  },
  {
    title: '6. Downloads & external links',
    paragraphs: [
      'Official installers and issue tracking are hosted on GitHub. Links to GitHub or other external sites are provided for convenience and are governed by their own terms and policies.',
    ],
  },
  {
    title: '7. Brand & intellectual property',
    paragraphs: [
      'The Odo Notes name, lowercase “odo” mark, app icon, and original website design belong to the Odo Notes project. Feedback or feature ideas you choose to share may be used freely to improve the app without obligation or compensation.',
    ],
  },
  {
    title: '8. Changes to these terms',
    paragraphs: [
      'We may update these terms as Odo Notes moves toward a future stable release. When we do, we will update the date at the top of this page.',
    ],
  },
];

export function LegalPage({ navbar, onNavigate }: LegalPageProps) {
  return (
    <div className="bg-cream pb-24">
      <AtmosphereStage tone="apricot" navbar={navbar} notch>
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 text-center space-y-5">
          <div className="inline-flex items-center gap-2 bg-white/85 dark:bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-[13px] font-medium text-foreground border border-black/[0.06] dark:border-white/[0.12]">
            Legal &amp; Terms · Updated December 2026
          </div>
          <h1
            className="mx-auto max-w-3xl font-medium tracking-[-0.03em] leading-[1.04] text-foreground"
            style={{ fontSize: 'clamp(38px, 6.2vw, 72px)' }}
          >
            Simple, fair{' '}
            <span className="font-serif italic font-normal text-[#D87532]">terms</span>.
          </h1>
          <p className="mx-auto max-w-[46ch] text-[16px] sm:text-[18px] leading-[1.6] text-foreground/72">
            Clear rules for downloading and using the Odo Notes desktop beta — written for people,
            not lawyers.
          </p>
        </div>
      </AtmosphereStage>

      <div className="mx-auto max-w-[860px] px-5 sm:px-8 pt-16 space-y-12">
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
              <div className="text-[14px] font-medium text-foreground">Legal or licensing questions?</div>
              <a
                href={`mailto:${SITE_CONFIG.feedbackEmail}?subject=${encodeURIComponent('Legal question — Odo Notes')}`}
                className="text-[14.5px] text-[#426DF5] hover:underline underline-offset-4"
              >
                {SITE_CONFIG.feedbackEmail}
              </a>
            </div>
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacy');
              }}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-foreground hover:text-[#426DF5] transition-colors"
            >
              <span>Read Privacy Policy</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
