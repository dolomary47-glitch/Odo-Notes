import { ArrowRight, ChevronRight } from 'lucide-react';
import { SITE_CONFIG } from '@/src/config/site';

interface ClosingCtaProps {
  heading?: string;
  body?: string;
  onOpenDownload: () => void;
  onNavigateBeta: () => void;
}

export function ClosingCta({
  heading = SITE_CONFIG.closingLine,
  body = `Download Odo Notes for free during the beta. ${SITE_CONFIG.closingSub}`,
  onOpenDownload,
  onNavigateBeta,
}: ClosingCtaProps) {
  return (
    <section className="mx-auto max-w-[1180px] px-5 sm:px-8 pb-24">
      <div className="relative rounded-[28px] sm:rounded-[34px] overflow-hidden border border-black/[0.06] dark:border-white/[0.1] px-8 py-16 sm:px-16 sm:py-20 text-white bg-[#2E5BF0]">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 70% at 88% 85%, rgba(123,166,255,0.65) 0%, transparent 65%), radial-gradient(45% 60% at 12% 15%, rgba(25,58,190,0.65) 0%, transparent 70%), linear-gradient(135deg, #3563F6 0%, #244FD8 100%)',
          }}
        />
        <div aria-hidden="true" className="absolute inset-0 atmo-grain opacity-20" />
        <div aria-hidden="true" className="absolute inset-0 paper-grid-inverse opacity-40" />

        <div className="relative z-10 max-w-2xl space-y-6">
          <h2 className="text-[clamp(2.4rem,5vw,4rem)] font-medium tracking-[-0.03em] leading-[1.04]">
            {heading.endsWith('.') ? (
              <>
                <span className="font-serif italic font-normal text-[1.08em]">{heading.slice(0, -1)}</span>
                <span>.</span>
              </>
            ) : (
              heading
            )}
          </h2>
          <p className="text-[17px] leading-[1.65] text-white/90 max-w-[46ch]">
            {body}
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onOpenDownload}
              className="inline-flex items-center gap-3 bg-[#0B0F1A] hover:bg-[#161C2C] text-white rounded-full pl-6 pr-2 py-2 text-[14.5px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <span>Download for desktop</span>
              <span className="w-7 h-7 rounded-full bg-white/15 inline-flex items-center justify-center">
                <ChevronRight className="w-4 h-4" />
              </span>
            </button>
            <button
              type="button"
              onClick={onNavigateBeta}
              className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-white hover:text-white/80 underline-offset-4 hover:underline transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>About the beta</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
