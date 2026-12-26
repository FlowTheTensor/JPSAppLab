import { LANGUAGES, Locales, LocaleType } from '@cloud-editor-mono/common';

import german from '../../../../lang/de.json';

const STORAGE_KEY = 'app-lab-language';

// The language of the texts in the source code.
export const SOURCE_LOCALE = Locales.ENGLISH;

// The language shown until the user picks another one in Settings.
export const INITIAL_LOCALE: LocaleType = Locales.GERMAN;

// English needs no entry: its texts are the default messages in the code.
export const TRANSLATIONS: Partial<Record<LocaleType, Record<string, string>>> =
  {
    [Locales.GERMAN]: german,
  };

export const loadLocale = (): LocaleType => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored && stored in LANGUAGES
      ? (stored as LocaleType)
      : INITIAL_LOCALE;
  } catch {
    return INITIAL_LOCALE;
  }
};

export const saveLocale = (locale: LocaleType): void => {
  try {
    localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Without storage the choice lasts until App Lab restarts.
  }
};
