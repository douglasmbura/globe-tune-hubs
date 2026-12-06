import i18n from '@/i18n';
import { LANG_STORAGE_KEY } from '@/i18n/locales';

/** Remember an explicit language choice and switch the interface to it. */
export const chooseLanguage = (code: string) => {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, code);
  } catch {
    // storage unavailable: the choice still applies to this visit
  }
  void i18n.changeLanguage(code);
};
