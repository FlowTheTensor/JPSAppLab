export interface Language {
  name: string;
}

export const Locales = {
  ENGLISH: 'en-us',
  GERMAN: 'de',
} as const;

export type LocaleType = typeof Locales[keyof typeof Locales];

export const LANGUAGES: Record<LocaleType, Language> = {
  [Locales.ENGLISH]: {
    name: 'English',
  },
  [Locales.GERMAN]: {
    name: 'Deutsch',
  },
} as const;
