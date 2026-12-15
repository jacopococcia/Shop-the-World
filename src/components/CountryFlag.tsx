import React from 'react';

interface CountryFlagProps {
  isoCode: string;
  className?: string;
}

/**
 * Lightweight inline SVG flags for all 19 European markets in Shop the World.
 * Renders crisply across Windows, Linux, macOS, iOS, and Android without OS emoji gaps.
 */
export function CountryFlag({ isoCode, className = 'h-3 w-[18px]' }: CountryFlagProps) {
  const code = (isoCode || '').toUpperCase();

  return (
    <svg
      viewBox="0 0 24 16"
      aria-hidden="true"
      focusable="false"
      className={`inline-block shrink-0 rounded-[2px] ring-1 ring-black/15 ${className}`}
    >
      {code === 'IT' && (
        <>
          <rect width="8" height="16" fill="#009246" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#CE2B37" />
        </>
      )}

      {code === 'DE' && (
        <>
          <rect width="24" height="5.34" fill="#000000" />
          <rect y="5.33" width="24" height="5.34" fill="#DD0000" />
          <rect y="10.66" width="24" height="5.34" fill="#FFCE00" />
        </>
      )}

      {code === 'PL' && (
        <>
          <rect width="24" height="8" fill="#FFFFFF" />
          <rect y="8" width="24" height="8" fill="#DC143C" />
        </>
      )}

      {code === 'EE' && (
        <>
          <rect width="24" height="5.34" fill="#0072CE" />
          <rect y="5.33" width="24" height="5.34" fill="#000000" />
          <rect y="10.66" width="24" height="5.34" fill="#FFFFFF" />
        </>
      )}

      {code === 'CZ' && (
        <>
          <rect width="24" height="8" fill="#FFFFFF" />
          <rect y="8" width="24" height="8" fill="#D7141A" />
          <polygon points="0,0 12,8 0,16" fill="#11457E" />
        </>
      )}

      {code === 'SK' && (
        <>
          <rect width="24" height="5.34" fill="#FFFFFF" />
          <rect y="5.33" width="24" height="5.34" fill="#0B4EA2" />
          <rect y="10.66" width="24" height="5.34" fill="#EE1C25" />
          <path d="M5 4.2h4.4v4.4c0 1.8-2.2 2.8-2.2 2.8S5 10.4 5 8.6V4.2Z" fill="#EE1C25" stroke="#FFFFFF" strokeWidth="0.6" />
          <path d="M7.2 5.2v4.6M6 6.5h2.4M5.7 7.8h3" stroke="#FFFFFF" strokeWidth="0.7" />
        </>
      )}

      {code === 'SI' && (
        <>
          <rect width="24" height="5.34" fill="#FFFFFF" />
          <rect y="5.33" width="24" height="5.34" fill="#005DA4" />
          <rect y="10.66" width="24" height="5.34" fill="#ED1C24" />
          <path d="M4.5 3.2h3.8v3.5c0 1.4-1.9 2.2-1.9 2.2s-1.9-.8-1.9-2.2V3.2Z" fill="#005DA4" stroke="#ED1C24" strokeWidth="0.5" />
          <path d="M5 7.4l1.4-1.8 1.4 1.8H5Z" fill="#FFFFFF" />
        </>
      )}

      {code === 'HU' && (
        <>
          <rect width="24" height="5.34" fill="#CE2939" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.66" width="24" height="5.34" fill="#477050" />
        </>
      )}

      {code === 'RO' && (
        <>
          <rect width="8" height="16" fill="#002B7F" />
          <rect x="8" width="8" height="16" fill="#FCD116" />
          <rect x="16" width="8" height="16" fill="#CE1126" />
        </>
      )}

      {code === 'GR' && (
        <>
          <rect width="24" height="16" fill="#0D5EAF" />
          <rect y="1.78" width="24" height="1.78" fill="#FFFFFF" />
          <rect y="5.33" width="24" height="1.78" fill="#FFFFFF" />
          <rect y="8.89" width="24" height="1.78" fill="#FFFFFF" />
          <rect y="12.44" width="24" height="1.78" fill="#FFFFFF" />
          <rect width="9.5" height="8.89" fill="#0D5EAF" />
          <rect x="3.9" width="1.7" height="8.89" fill="#FFFFFF" />
          <rect y="3.6" width="9.5" height="1.7" fill="#FFFFFF" />
        </>
      )}

      {code === 'BG' && (
        <>
          <rect width="24" height="5.34" fill="#FFFFFF" />
          <rect y="5.33" width="24" height="5.34" fill="#00966E" />
          <rect y="10.66" width="24" height="5.34" fill="#D62612" />
        </>
      )}

      {code === 'HR' && (
        <>
          <rect width="24" height="5.34" fill="#FF0000" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.66" width="24" height="5.34" fill="#171796" />
          <rect x="9.8" y="4.8" width="4.4" height="5.4" rx="0.8" fill="#FFFFFF" stroke="#171796" strokeWidth="0.4" />
          <rect x="10.2" y="5.2" width="1.2" height="1.4" fill="#FF0000" />
          <rect x="12.6" y="5.2" width="1.2" height="1.4" fill="#FF0000" />
          <rect x="11.4" y="6.6" width="1.2" height="1.4" fill="#FF0000" />
          <rect x="10.2" y="8" width="1.2" height="1.4" fill="#FF0000" />
          <rect x="12.6" y="8" width="1.2" height="1.4" fill="#FF0000" />
        </>
      )}

      {code === 'AL' && (
        <>
          <rect width="24" height="16" fill="#E41E20" />
          <path
            d="M12 4.4c-.7 0-1.1.4-1.4 1-.6-.4-1.5-.3-2.1.2.4.5.9.8 1.5.9-.8.6-1.4 1.4-1.6 2.4.8-.1 1.6-.4 2.2-.9-.1.9-.6 1.7-1.2 2.4.9.1 1.7-.3 2.3-1 .1.7.1 1.4.3 2 .2-.6.2-1.3.3-2 .6.7 1.4 1.1 2.3 1-.6-.7-1.1-1.5-1.2-2.4.6.5 1.4.8 2.2.9-.2-1-.8-1.8-1.6-2.4.6-.1 1.1-.4 1.5-.9-.6-.5-1.5-.6-2.1-.2-.3-.6-.7-1-1.4-1Z"
            fill="#111111"
          />
        </>
      )}

      {code === 'ME' && (
        <>
          <rect width="24" height="16" fill="#D4AF37" />
          <rect x="1.2" y="1.2" width="21.6" height="13.6" fill="#C40308" />
          <circle cx="12" cy="8" r="2.8" fill="#D4AF37" />
          <rect x="10.8" y="6.8" width="2.4" height="2.4" fill="#0B4EA2" />
        </>
      )}

      {code === 'BA' && (
        <>
          <rect width="24" height="16" fill="#002395" />
          <polygon points="6.5,0 18.5,0 18.5,14.5" fill="#FECB00" />
          <circle cx="5.2" cy="2.2" r="0.8" fill="#FFFFFF" />
          <circle cx="7.4" cy="4.6" r="0.8" fill="#FFFFFF" />
          <circle cx="9.6" cy="7" r="0.8" fill="#FFFFFF" />
          <circle cx="11.8" cy="9.4" r="0.8" fill="#FFFFFF" />
          <circle cx="14" cy="11.8" r="0.8" fill="#FFFFFF" />
          <circle cx="16.2" cy="14.2" r="0.8" fill="#FFFFFF" />
        </>
      )}

      {code === 'RS' && (
        <>
          <rect width="24" height="5.34" fill="#C6363C" />
          <rect y="5.33" width="24" height="5.34" fill="#0C4076" />
          <rect y="10.66" width="24" height="5.34" fill="#FFFFFF" />
          <rect x="5.4" y="4.5" width="3.8" height="5.8" rx="0.8" fill="#C6363C" stroke="#D4AF37" strokeWidth="0.6" />
          <path d="M7.3 5.5v3.8M6.1 7.4h2.4" stroke="#FFFFFF" strokeWidth="0.7" />
        </>
      )}

      {code === 'ES' && (
        <>
          <rect width="24" height="4" fill="#AA151B" />
          <rect y="4" width="24" height="8" fill="#F1BF00" />
          <rect y="12" width="24" height="4" fill="#AA151B" />
          <rect x="5.6" y="5.8" width="3.2" height="4.4" rx="0.6" fill="#AA151B" stroke="#8C6D1F" strokeWidth="0.5" />
        </>
      )}

      {code === 'PT' && (
        <>
          <rect width="9.6" height="16" fill="#006600" />
          <rect x="9.6" width="14.4" height="16" fill="#FF0000" />
          <circle cx="9.6" cy="8" r="3" fill="#FFCC00" />
          <rect x="8.2" y="6.6" width="2.8" height="2.8" rx="0.6" fill="#FFFFFF" stroke="#FF0000" strokeWidth="0.7" />
        </>
      )}

      {code === 'LV' && (
        <>
          <rect width="24" height="16" fill="#9E3039" />
          <rect y="6.4" width="24" height="3.2" fill="#FFFFFF" />
        </>
      )}

      {![
        'IT',
        'DE',
        'PL',
        'EE',
        'CZ',
        'SK',
        'SI',
        'HU',
        'RO',
        'GR',
        'BG',
        'HR',
        'AL',
        'ME',
        'BA',
        'RS',
        'ES',
        'PT',
        'LV',
      ].includes(code) && (
        <>
          <rect width="24" height="16" fill="#003399" />
          <circle cx="12" cy="8" r="4" fill="none" stroke="#FFCC00" strokeWidth="1.2" strokeDasharray="1.2 1.6" />
        </>
      )}
    </svg>
  );
}
