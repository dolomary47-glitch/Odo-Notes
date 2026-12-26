import { ReactNode } from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { OdoGlyph } from '@/src/components/brand/OdoBrand';
import { AtmosphereStage } from '@/src/components/layout/AtmosphereStage';

interface NotFoundPageProps {
  navbar: ReactNode;
  onGoHome: () => void;
  onOpenDownload: () => void;
}

export function NotFoundPage({ navbar, onGoHome, onOpenDownload }: NotFoundPageProps) {
  return (
    <div className="bg-cream flex-1 flex flex-col">
      <AtmosphereStage tone="periwinkle" navbar={navbar} className="flex-1 flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center text-center px-5 py-24 space-y-6">
          <OdoGlyph size={52} />
          <h1
            className="max-w-xl font-medium tracking-[-0.03em] leading-[1.06] text-foreground"
            style={{ fontSize: 'clamp(34px, 5.2vw, 58px)' }}
          >
            This page hasn&apos;t been{' '}
            <span className="font-serif italic font-normal text-[#426DF5]">written</span> yet.
          </h1>
          <p className="text-[16px] leading-[1.65] text-foreground/70 max-w-md">
            The link may be wrong — or the note is waiting to be created.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/10 dark:border-white/15 bg-white/80 dark:bg-white/10 text-foreground text-[14px] font-medium hover:bg-white dark:hover:bg-white/15 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Go home</span>
            </button>
            <button
              type="button"
              onClick={onOpenDownload}
              className="inline-flex items-center gap-2.5 bg-[#0B0F1A] dark:bg-white text-white dark:text-[#0B0F1A] rounded-full pl-5 pr-1.5 py-1.5 text-[14px] font-medium hover:opacity-92 transition-opacity cursor-pointer"
            >
              <span>Download</span>
              <span className="w-6 h-6 rounded-full bg-white/15 dark:bg-black/10 inline-flex items-center justify-center">
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>
        </div>
      </AtmosphereStage>
    </div>
  );
}
