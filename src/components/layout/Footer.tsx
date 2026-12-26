import { RoutePath, SITE_CONFIG } from '@/src/config/site';
import { OdoGlyph } from '@/src/components/brand/OdoBrand';

interface FooterProps {
  onNavigate: (path: RoutePath | string) => void;
  onOpenDownload: () => void;
}

export function Footer({ onNavigate, onOpenDownload }: FooterProps) {
  const link = (path: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="mt-auto bg-cream border-t border-border pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 pb-12">
          <div className="space-y-3 max-w-xs">
            <a
              href="/"
              onClick={link('/')}
              className="inline-flex items-center gap-2.5 text-foreground"
            >
              <OdoGlyph size={26} />
              <span className="font-bold tracking-tight text-[19px]">odo</span>
            </a>
            <p className="text-[14.5px] text-muted-foreground leading-relaxed">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          <div className="space-y-3">
            <div className="text-[13px] font-semibold text-foreground">Product</div>
            <ul className="space-y-2.5 text-[14px] text-muted-foreground">
              <li>
                <a href="/features" onClick={link('/features')} className="hover:text-foreground transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="/beta" onClick={link('/beta')} className="hover:text-foreground transition-colors">
                  Beta
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenDownload}
                  className="hover:text-foreground transition-colors cursor-pointer"
                >
                  Download desktop
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-[13px] font-semibold text-foreground">Learn</div>
            <ul className="space-y-2.5 text-[14px] text-muted-foreground">
              <li>
                <a href="/about" onClick={link('/about')} className="hover:text-foreground transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="/faq" onClick={link('/faq')} className="hover:text-foreground transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-[13px] font-semibold text-foreground">Beta channels</div>
            <ul className="space-y-2.5 text-[14px] text-muted-foreground">
              <li>
                <a href="/beta#feedback" onClick={link('/beta#feedback')} className="hover:text-foreground transition-colors">
                  Send feedback
                </a>
              </li>
              <li>
                <a href="/beta#limitations" onClick={link('/beta#limitations')} className="hover:text-foreground transition-colors">
                  Good to know
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline-rule" />

        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-[13px] text-muted-foreground">
          <span>© odo notes · {SITE_CONFIG.versionTag}</span>
          <div className="flex flex-wrap items-center gap-5">
            <a href="/privacy" onClick={link('/privacy')} className="hover:text-foreground transition-colors">
              Privacy
            </a>
            <a href="/legal" onClick={link('/legal')} className="hover:text-foreground transition-colors">
              Legal
            </a>
            <span className="hidden sm:inline text-border">·</span>
            <span className="hidden sm:inline">{SITE_CONFIG.footerSignOff}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
