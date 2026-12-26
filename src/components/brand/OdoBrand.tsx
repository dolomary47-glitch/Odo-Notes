import { useId } from 'react';
import { ASSETS } from '@/src/config/site';

interface OdoGlyphProps {
  size?: number;
  breathing?: boolean;
  className?: string;
}

/**
 * Official Odo Notes app icon, cleanly clipped to a smooth rounded square
 * so it sits seamlessly on both light and dark surfaces.
 */
export function OdoGlyph({ size = 28, breathing = false, className = '' }: OdoGlyphProps) {
  return (
    <span
      className={`inline-flex shrink-0 overflow-hidden bg-[#426DF5] ${
        breathing ? 'odo-breathing' : ''
      } ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.225),
      }}
    >
      <img
        src={ASSETS.logo}
        alt="Odo Notes"
        width={size}
        height={size}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover scale-[1.03]"
      />
    </span>
  );
}

interface OdoWordmarkProps {
  tileSize?: number;
  className?: string;
}

/**
 * Real Odo Notes icon paired with lowercase "odo" wordmark.
 */
export function OdoWordmark({ tileSize = 28, className = '' }: OdoWordmarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <OdoGlyph size={tileSize} />
      <span className="text-[20px] font-bold tracking-[-0.04em] text-foreground leading-none">
        odo
      </span>
    </span>
  );
}

interface BootFaceSvgProps {
  size?: number;
  mode?: 'once' | 'loop' | 'static';
  inverse?: boolean;
  className?: string;
}

/**
 * Friendly Odo smiley face used subtly on first visit and the closing band.
 */
export function BootFaceSvg({
  size = 128,
  mode = 'once',
  inverse = false,
  className = '',
}: BootFaceSvgProps) {
  const reactId = useId();
  const gradId = `odo-boot-grad-${reactId.replace(/:/g, '')}`;
  const modeClass =
    mode === 'loop' ? 'odo-boot-loop' : mode === 'once' ? 'odo-boot-playing' : '';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 128 128"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${modeClass} ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="64" y1="12" x2="64" y2="116" gradientUnits="userSpaceOnUse">
          {inverse ? (
            <>
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#FFFFFF" />
              <stop offset="50.01%" stopColor="#DCE7FF" />
              <stop offset="100%" stopColor="#DCE7FF" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#7BA6FF" />
              <stop offset="50%" stopColor="#7BA6FF" />
              <stop offset="50.01%" stopColor="#426DF5" />
              <stop offset="100%" stopColor="#426DF5" />
            </>
          )}
        </linearGradient>
      </defs>

      <circle
        cx="64"
        cy="64"
        r="52"
        stroke={`url(#${gradId})`}
        strokeWidth="1.5"
        strokeOpacity="0.18"
      />

      <g transform="translate(64 64)">
        <circle
          className="odo-eye-left"
          cx={mode === 'static' ? -18 : 0}
          cy={mode === 'static' ? -10 : 0}
          r="8"
          fill={inverse ? '#FFFFFF' : '#7BA6FF'}
          style={
            mode === 'static'
              ? undefined
              : { transform: 'rotate(-260deg) translateX(26px) rotate(260deg)' }
          }
        />
        <circle
          className="odo-eye-right"
          cx={mode === 'static' ? 18 : 0}
          cy={mode === 'static' ? -10 : 0}
          r="8"
          fill={inverse ? '#FFFFFF' : '#7BA6FF'}
          style={
            mode === 'static'
              ? undefined
              : { transform: 'rotate(200deg) translateX(26px) rotate(-200deg)' }
          }
        />
      </g>

      <circle
        className="odo-smile-arc"
        cx="64"
        cy="64"
        r="44"
        stroke={inverse ? '#FFFFFF' : '#426DF5'}
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray="138 277"
        strokeDashoffset={mode === 'static' ? 0 : 175.93}
        transform="rotate(20 64 64)"
      />
    </svg>
  );
}

interface FloatingCardsArtProps {
  className?: string;
}

export function FloatingCardsArt({ className = '' }: FloatingCardsArtProps) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle
        cx="110"
        cy="110"
        r="82"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeWidth="1.25"
        strokeDasharray="5 7"
      />
      <g className="odo-float-a">
        <rect
          x="48"
          y="64"
          width="88"
          height="108"
          rx="14"
          fill="#426DF5"
          fillOpacity="0.16"
          stroke="#426DF5"
          strokeOpacity="0.45"
          strokeWidth="1.25"
        />
        <rect x="64" y="88" width="44" height="6" rx="3" fill="#426DF5" fillOpacity="0.55" />
        <rect x="64" y="104" width="56" height="4" rx="2" fill="#426DF5" fillOpacity="0.32" />
        <rect x="64" y="116" width="40" height="4" rx="2" fill="#426DF5" fillOpacity="0.24" />
      </g>
      <g className="odo-float-b">
        <rect
          x="92"
          y="50"
          width="88"
          height="112"
          rx="14"
          fill="var(--card)"
          stroke="var(--border)"
          strokeWidth="1.25"
        />
        <rect x="108" y="70" width="14" height="3" rx="1.5" fill="#F97316" />
        <rect x="108" y="84" width="46" height="6" rx="3" fill="var(--foreground)" fillOpacity="0.2" />
        <rect x="108" y="100" width="56" height="4" rx="2" fill="var(--muted-foreground)" fillOpacity="0.28" />
        <rect x="108" y="112" width="50" height="4" rx="2" fill="var(--muted-foreground)" fillOpacity="0.22" />
      </g>
    </svg>
  );
}
