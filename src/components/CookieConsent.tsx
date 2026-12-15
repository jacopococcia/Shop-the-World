import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function CookiePreferences() {
  const { consent, updateConsent, preferencesOpen, setPreferencesOpen } = useStore();
  const [analytics, setAnalytics] = useState(consent.analytics);
  const [preferences, setPreferences] = useState(consent.preferences);

  useEffect(() => {
    setAnalytics(consent.analytics);
    setPreferences(consent.preferences);
  }, [consent, preferencesOpen]);

  if (!preferencesOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b2033]/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-prefs-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-[#e1e7ec] bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#e1e7ec] pb-4">
          <div>
            <h2 id="cookie-prefs-title" className="text-lg font-semibold text-[#17202a]">
              Cookie & Privacy Preferences
            </h2>
            <p className="mt-1 text-xs text-[#5a6876]">
              Manage how Shop the World stores non-essential cookies under EU privacy standards.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPreferencesOpen(false)}
            aria-label="Close cookie preferences"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#5a6876] hover:bg-[#f7f9fb]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div className="flex items-start justify-between gap-4 rounded-lg border border-[#e1e7ec] bg-[#f7f9fb] p-4">
            <div>
              <p className="text-sm font-semibold text-[#17202a]">Strictly Necessary</p>
              <p className="mt-0.5 text-xs text-[#5a6876]">
                Required for core navigation, security, and saving your consent choice. Always active.
              </p>
            </div>
            <span className="shrink-0 text-xs font-semibold text-[#2f8f68]">Always on</span>
          </div>

          <label className="flex cursor-pointer items-start justify-between gap-4 rounded-lg border border-[#e1e7ec] p-4">
            <div>
              <p className="text-sm font-semibold text-[#17202a]">Privacy-Safe Affiliate Analytics</p>
              <p className="mt-0.5 text-xs text-[#5a6876]">
                Records anonymized outbound retailer clicks (product, country, merchant domain) with no personal identifiers.
              </p>
            </div>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="mt-1 h-5 w-5 rounded border-[#cbd5e1] text-[#12304a]"
            />
          </label>

          <label className="flex cursor-pointer items-start justify-between gap-4 rounded-lg border border-[#e1e7ec] p-4">
            <div>
              <p className="text-sm font-semibold text-[#17202a]">Interface Preferences</p>
              <p className="mt-0.5 text-xs text-[#5a6876]">
                Remembers your selected UI language and saved shortlist locally in your browser.
              </p>
            </div>
            <input
              type="checkbox"
              checked={preferences}
              onChange={(e) => setPreferences(e.target.checked)}
              className="mt-1 h-5 w-5 rounded border-[#cbd5e1] text-[#12304a]"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-2.5 border-t border-[#e1e7ec] pt-4">
          <button
            type="button"
            onClick={() => {
              updateConsent({ analytics: false, preferences: false });
              setPreferencesOpen(false);
            }}
            className="min-h-[44px] rounded-lg border border-[#e1e7ec] px-4 py-2 text-xs font-semibold text-[#17202a] hover:bg-[#f7f9fb]"
          >
            Reject Non-Essential
          </button>
          <button
            type="button"
            onClick={() => {
              updateConsent({ analytics, preferences });
              setPreferencesOpen(false);
            }}
            className="min-h-[44px] rounded-lg bg-[#12304a] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0b2033]"
          >
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
}

export function CookieBanner() {
  const { consent, updateConsent, setPreferencesOpen } = useStore();

  if (consent.decided) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent notice"
      className="fixed bottom-3 left-3 right-3 z-40 mx-auto max-w-4xl rounded-xl border border-[#e1e7ec] bg-white p-3.5 shadow-lg sm:bottom-4 sm:left-4 sm:right-4 sm:p-4"
    >
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center md:gap-4">
        <div className="flex items-start gap-2.5 sm:gap-3">
          <Cookie className="mt-0.5 h-4 w-4 shrink-0 text-[#12304a] sm:h-5 sm:w-5" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-[#5a6876]">
            We use essential storage to run Shop the World and, only with your prior consent,
            anonymized analytics to measure outbound retailer clicks.{' '}
            <Link to="/cookie-policy" className="font-medium text-[#12304a] underline">
              Cookie Policy
            </Link>
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPreferencesOpen(true)}
            className="min-h-[38px] rounded-lg border border-[#e1e7ec] px-2.5 py-1.5 text-xs font-medium text-[#17202a] hover:bg-[#f7f9fb] sm:min-h-[40px] sm:px-3"
          >
            Preferences
          </button>
          <button
            type="button"
            onClick={() => updateConsent({ analytics: false, preferences: false })}
            className="min-h-[38px] rounded-lg border border-[#e1e7ec] px-2.5 py-1.5 text-xs font-medium text-[#17202a] hover:bg-[#f7f9fb] sm:min-h-[40px] sm:px-3"
          >
            Reject Non-Essential
          </button>
          <button
            type="button"
            onClick={() => updateConsent({ analytics: true, preferences: true })}
            className="min-h-[38px] rounded-lg bg-[#12304a] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0b2033] sm:min-h-[40px] sm:px-3.5"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
