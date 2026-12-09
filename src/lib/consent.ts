/**
 * Consent for ads and analytics.
 *
 * index.html sets Google Consent Mode defaults before anything loads: ads and analytics
 * storage are denied for visitors in the EEA, UK and Switzerland until they choose. The
 * consent banner itself is Google's certified CMP ("Privacy & messaging" in AdSense),
 * which loads with the AdSense script and updates Consent Mode when the visitor answers.
 */

type GoogleFC = {
  callbackQueue?: Array<(() => void) | Record<string, () => void>>;
  showRevocationMessage?: () => void;
};

declare global {
  interface Window {
    googlefc?: GoogleFC;
  }
}

/** Reopen the consent message so a visitor can change or withdraw consent. */
export const openPrivacySettings = () => {
  if (typeof window === 'undefined') return;
  const fc: GoogleFC = (window.googlefc = window.googlefc || {});
  fc.callbackQueue = fc.callbackQueue || [];
  fc.callbackQueue.push(() => window.googlefc?.showRevocationMessage?.());
};
