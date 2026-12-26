import { ReactNode } from 'react';

export type AtmosphereTone = 'blue' | 'periwinkle' | 'sage' | 'apricot';

const TONE_CLASS: Record<AtmosphereTone, string> = {
  blue: 'atmo-blue',
  periwinkle: 'atmo-periwinkle',
  sage: 'atmo-sage',
  apricot: 'atmo-apricot',
};

interface AtmosphereStageProps {
  tone?: AtmosphereTone;
  activeToneIndex?: number;
  cycling?: boolean;
  navbar?: ReactNode;
  children: ReactNode;
  notch?: boolean;
  className?: string;
}

const CYCLE_CLASSES = ['atmo-blue', 'atmo-periwinkle', 'atmo-sage', 'atmo-apricot'];

/**
 * Framed, tactile, grainy gradient stage wrapping each page's top canvas
 * so every route feels like stepping into Odo's calm dimension.
 */
export function AtmosphereStage({
  tone = 'blue',
  activeToneIndex = 0,
  cycling = false,
  navbar,
  children,
  notch = false,
  className = '',
}: AtmosphereStageProps) {
  return (
    <div className="w-full px-2.5 sm:px-4 pt-2.5 sm:pt-4">
      <div
        className={`relative w-full rounded-[24px] sm:rounded-[32px] overflow-hidden border border-black/[0.06] dark:border-white/[0.08] ${className}`}
      >
        {/* Background gradient layer(s) */}
        {cycling ? (
          CYCLE_CLASSES.map((cls, idx) => (
            <div
              key={cls}
              aria-hidden="true"
              className={`absolute inset-0 ${cls} atmo-layer-drift transition-opacity duration-[900ms] ease-in-out ${
                idx === activeToneIndex ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))
        ) : (
          <div
            aria-hidden="true"
            className={`absolute inset-0 ${TONE_CLASS[tone]} atmo-layer-drift`}
          />
        )}

        {/* Fine tactile archival paper grain */}
        <div aria-hidden="true" className="absolute inset-0 atmo-grain" />

        {/* Subtle light top wash for crisp floating nav legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/25 dark:from-black/25 to-transparent pointer-events-none"
        />

        {/* Foreground content */}
        <div className="relative z-10 flex flex-col">
          {navbar}
          {children}
        </div>

        {/* Optional Vela-inspired curved S-notch rising on the right edge */}
        {notch && (
          <div aria-hidden="true" className="relative z-20 w-full -mb-px pointer-events-none leading-none">
            <svg
              viewBox="0 0 1440 62"
              preserveAspectRatio="none"
              className="block w-full h-[36px] sm:h-[58px] fill-cream"
            >
              <path d="M0 62 H1062 C1092 62 1098 54 1116 34 C1138 9 1146 1 1178 1 H1440 V62 Z" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}
