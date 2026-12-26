import { LocaleType } from '@cloud-editor-mono/common';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { IntlProvider, ReactIntlErrorCode } from 'react-intl';

import { I18nContext } from './i18nContext';
import { loadLocale, saveLocale, SOURCE_LOCALE, TRANSLATIONS } from './locale';

interface I18nProviderProps {
  children?: React.ReactNode;
}

// A text without a translation is shown in English, which needs no error in the log.
const onIntlError = (error: { code: string }): void => {
  if (error.code !== ReactIntlErrorCode.MISSING_TRANSLATION) {
    console.error(error);
  }
};

export const I18nProvider: React.FC<I18nProviderProps> = ({
  children,
}: I18nProviderProps) => {
  const [currentLocale, setLocale] = useState<LocaleType>(loadLocale);

  const setCurrentLocale = useCallback((locale: LocaleType): void => {
    saveLocale(locale);
    setLocale(locale);
  }, []);

  useEffect(() => {
    document.documentElement.lang = currentLocale;
  }, [currentLocale]);

  const contextValue = useMemo(
    () => ({ currentLocale, setCurrentLocale }),
    [currentLocale, setCurrentLocale],
  );

  return (
    <I18nContext.Provider value={contextValue}>
      <IntlProvider
        locale={currentLocale}
        defaultLocale={SOURCE_LOCALE}
        messages={TRANSLATIONS[currentLocale]}
        onError={onIntlError}
      >
        {children}
      </IntlProvider>
    </I18nContext.Provider>
  );
};
