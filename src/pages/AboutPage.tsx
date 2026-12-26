import { ReactNode } from 'react';
import { RoutePath } from '@/src/config/site';
import { PRINCIPLES } from '@/src/data/odoData';
import { OdoGlyph } from '@/src/components/brand/OdoBrand';
import { AtmosphereStage } from '@/src/components/layout/AtmosphereStage';
import { ClosingCta } from '@/src/components/layout/ClosingCta';

interface AboutPageProps {
  navbar: ReactNode;
  onNavigate: (path: RoutePath | string) => void;
  onOpenDownload: () => void;
}

export function AboutPage({ navbar, onNavigate, onOpenDownload }: AboutPageProps) {
  return (
    <div className="bg-cream">
      <AtmosphereStage tone="apricot" navbar={navbar} notch>
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 text-center flex flex-col items-center space-y-6">
          <OdoGlyph size={54} />
          <h1
            className="mx-auto max-w-3xl font-medium tracking-[-0.03em] leading-[1.04] text-foreground"
            style={{ fontSize: 'clamp(38px, 6.2vw, 72px)' }}
          >
            <span className="font-serif italic font-normal text-[#C86425]">Quiet</span> software
            <br />
            for everyday thinking.
          </h1>
          <p className="mx-auto max-w-[50ch] text-[16.5px] sm:text-[18px] leading-[1.65] text-foreground/72">
            Most note apps ask you to learn a complicated system before you write a single line.
            We built Odo Notes to do the opposite: open it, write comfortably, and organize only
            when you need to.
          </p>
        </div>
      </AtmosphereStage>

      <section className="mx-auto max-w-[1160px] px-5 sm:px-8 py-20 sm:py-28 space-y-10">
        <div className="space-y-2 max-w-xl">
          <h2 className="text-[30px] sm:text-[34px] font-medium tracking-[-0.025em] text-foreground">
            Five simple ideas behind{' '}
            <span className="font-serif italic font-normal">odo</span>
          </h2>
          <p className="text-[15.5px] text-muted-foreground">
            You&apos;ll see these exact words in the welcome note when you open Odo for the first
            time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PRINCIPLES.map((principle) => (
            <div key={principle.number} className="rounded-3xl border border-border bg-card p-7 space-y-3">
              <div className="text-[13px] font-medium text-[#426DF5] tabular-nums">
                {principle.number}
              </div>
              <h3 className="text-[20px] font-medium tracking-tight text-foreground">
                {principle.title}
              </h3>
              <p className="text-[15px] leading-[1.65] text-muted-foreground">
                {principle.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <ClosingCta
        heading="Start with a blank page."
        onOpenDownload={onOpenDownload}
        onNavigateBeta={() => onNavigate('/beta')}
      />
    </div>
  );
}
