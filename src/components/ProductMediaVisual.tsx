import React, { useEffect, useState } from 'react';
import { isSafeMediaUrl } from '../utils/catalogEngine';

interface ProductMediaVisualProps {
  src?: string;
  alt: string;
  visualPreset?: string;
  countryCode?: string;
  categoryName?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

function StudioIllustration({
  preset,
  countryCode,
  categoryName,
}: {
  preset?: string;
  countryCode?: string;
  categoryName?: string;
}) {
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#e3e9ef] via-[#edf1f5] to-[#d9e2eb] p-6 select-none"
      role="img"
      aria-label={categoryName ? `${categoryName} studio illustration` : 'Product studio visual'}
    >
      <div
        className="pointer-events-none absolute inset-3 rounded-lg border border-white/60 bg-white/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(circle at 22% 18%, rgba(18,48,74,0.09) 0%, transparent 55%), radial-gradient(circle at 82% 84%, rgba(233,162,59,0.14) 0%, transparent 52%)',
        }}
      />
      <svg
        viewBox="0 0 240 160"
        className="relative z-10 h-32 w-48 text-[#12304a] drop-shadow-[0_6px_12px_rgba(18,48,74,0.08)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Architectural pedestal shadow */}
        <ellipse cx="120" cy="136" rx="70" ry="9" fill="#12304a" fillOpacity="0.14" />

        {preset === 'tools-drill' && (
          <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M62 62h78a14 14 0 0 1 14 14v8a10 10 0 0 1-10 10H82L70 124H50l10-38H52a8 8 0 0 1-8-8v-8a8 8 0 0 1 8-8h10Z" fill="#ffffff" />
            <rect x="154" y="69" width="24" height="16" rx="2" fill="#e1e7ec" />
            <path d="M178 73h18v8h-18" fill="#12304a" fillOpacity="0.15" />
            <rect x="46" y="124" width="38" height="12" rx="3" fill="#e9a23b" fillOpacity="0.35" />
            <line x1="78" y1="74" x2="128" y2="74" strokeOpacity="0.4" />
            <line x1="78" y1="82" x2="118" y2="82" strokeOpacity="0.4" />
          </g>
        )}

        {preset === 'travel-backpack' && (
          <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M100 36a20 20 0 0 1 40 0" />
            <rect x="76" y="38" width="88" height="92" rx="16" fill="#ffffff" />
            <path d="M76 68h88" />
            <rect x="92" y="82" width="56" height="34" rx="6" fill="#eef2f6" />
            <line x1="104" y1="68" x2="104" y2="94" stroke="#d96c4f" strokeWidth="3" />
            <line x1="136" y1="68" x2="136" y2="94" stroke="#d96c4f" strokeWidth="3" />
            <circle cx="104" cy="94" r="3" fill="#e9a23b" />
            <circle cx="136" cy="94" r="3" fill="#e9a23b" />
          </g>
        )}

        {preset === 'outdoor-flask' && (
          <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M108 26a12 12 0 0 1 24 0v8h-24v-8Z" fill="#e1e7ec" />
            <rect x="102" y="34" width="36" height="10" rx="2" fill="#12304a" fillOpacity="0.14" />
            <path d="M96 52a8 8 0 0 1 8-8h32a8 8 0 0 1 8 8v74a10 10 0 0 1-10 10h-28a10 10 0 0 1-10-10V52Z" fill="#ffffff" />
            <line x1="96" y1="74" x2="144" y2="74" strokeOpacity="0.25" />
            <line x1="96" y1="112" x2="144" y2="112" strokeOpacity="0.25" />
            <circle cx="120" cy="93" r="8" stroke="#2f8f68" />
          </g>
        )}

        {preset === 'office-lamp' && (
          <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M74 130h76a4 4 0 0 1 4 4v2H70v-2a4 4 0 0 1 4-4Z" fill="#12304a" fillOpacity="0.15" />
            <path d="M94 130L116 84L154 50" />
            <circle cx="116" cy="84" r="5" fill="#e9a23b" />
            <path d="M144 42l32 16-8 14-32-16 8-14Z" fill="#ffffff" />
            <path d="M150 66l-10 18M162 72l-6 18M172 78l2 16" stroke="#e9a23b" strokeWidth="1.8" strokeDasharray="3 3" />
          </g>
        )}

        {preset === 'garden-shears' && (
          <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M120 74C132 52 152 38 174 36c-2 22-16 40-38 48" fill="#ffffff" />
            <path d="M116 78C104 56 84 42 66 44c4 20 18 36 38 44" fill="#eef2f6" />
            <circle cx="118" cy="78" r="6" fill="#e9a23b" />
            <path d="M114 84c-14 14-26 30-32 46" strokeWidth="5" />
            <path d="M122 84c14 14 26 30 32 46" stroke="#2f8f68" strokeWidth="5" />
          </g>
        )}

        {preset === 'beauty-balm' && (
          <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <rect x="78" y="48" width="84" height="18" rx="4" fill="#e1e7ec" />
            <rect x="72" y="66" width="96" height="64" rx="10" fill="#ffffff" />
            <rect x="88" y="82" width="64" height="32" rx="3" fill="#f7f9fb" strokeOpacity="0.4" />
            <line x1="100" y1="94" x2="140" y2="94" stroke="#e9a23b" strokeWidth="2.4" />
            <line x1="106" y1="103" x2="134" y2="103" strokeOpacity="0.45" />
          </g>
        )}

        {preset === 'pet-bed' && (
          <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <rect x="44" y="62" width="152" height="64" rx="22" fill="#ffffff" />
            <rect x="64" y="76" width="112" height="36" rx="12" fill="#eef2f6" />
            <path d="M76 94c14-4 30-4 44 0s30 4 44 0" strokeOpacity="0.4" />
          </g>
        )}

        {(!preset ||
          ![
            'tools-drill',
            'travel-backpack',
            'outdoor-flask',
            'office-lamp',
            'garden-shears',
            'beauty-balm',
            'pet-bed',
          ].includes(preset)) && (
          <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="64" y="40" width="112" height="84" rx="10" fill="#ffffff" />
            <path d="M64 102l32-28 24 20 18-14 38 30" strokeOpacity="0.55" />
            <circle cx="96" cy="64" r="8" fill="#e9a23b" fillOpacity="0.4" />
          </g>
        )}
      </svg>

      <div className="relative z-10 mt-2 flex items-center gap-2 text-xs text-[#5a6876]">
        {countryCode && <span className="font-mono-tabular font-medium text-[#12304a]">{countryCode}</span>}
        {countryCode && categoryName && <span aria-hidden="true">·</span>}
        {categoryName && <span>{categoryName}</span>}
      </div>
    </div>
  );
}

export function ProductMediaVisual({
  src,
  alt,
  visualPreset,
  countryCode,
  categoryName,
  className = '',
  loading = 'lazy',
}: ProductMediaVisualProps) {
  const [failed, setFailed] = useState(false);
  const [useContain, setUseContain] = useState(false);

  useEffect(() => {
    setFailed(false);
    setUseContain(false);
  }, [src]);

  const isPreset = !src || src.startsWith('preset://') || !isSafeMediaUrl(src);
  const resolvedPreset = visualPreset || (src?.startsWith('preset://') ? src.replace('preset://', '') : undefined);

  if (isPreset || failed) {
    return (
      <div className={`relative aspect-[4/3] w-full overflow-hidden bg-[#f1f4f8] ${className}`}>
        <StudioIllustration
          preset={resolvedPreset}
          countryCode={countryCode}
          categoryName={categoryName}
        />
      </div>
    );
  }

  const resolvedSrc =
    src && src.startsWith('/src/assets/')
      ? `${import.meta.env.BASE_URL}${src.replace(/^\//, '')}`
      : src;

  return (
    <div className={`relative aspect-[4/3] w-full overflow-hidden bg-[#f5f7fa] ${className}`}>
      <img
        src={resolvedSrc}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={(e) => {
          const img = e.currentTarget;
          const isPortrait = img.naturalHeight > img.naturalWidth * 1.02;
          const isCutoutPng =
            /\.png(\?|$)/i.test(src || '') &&
            (img.naturalWidth < 700 || img.naturalHeight >= img.naturalWidth * 0.85);
          if (isPortrait || isCutoutPng) {
            setUseContain(true);
          }
        }}
        onError={() => setFailed(true)}
        className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.02] ${
          useContain ? 'object-contain p-4' : 'object-cover'
        }`}
      />
    </div>
  );
}
