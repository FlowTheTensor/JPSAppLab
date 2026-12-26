import { Locales } from '@cloud-editor-mono/common';
import { act, renderHook } from '@testing-library/react';
import { useContext } from 'react';
import { useIntl } from 'react-intl';

import { I18nContext } from './i18nContext';
import { I18nProvider } from './I18nContextProvider';

const run = {
  id: 'appLabRuntimeActions.run',
  defaultMessage: 'Run',
  description: 'Label of the button that runs the App',
};

const render = () =>
  renderHook(() => ({ intl: useIntl(), i18n: useContext(I18nContext) }), {
    wrapper: I18nProvider,
  });

describe('I18nProvider', () => {
  beforeEach(() => localStorage.removeItem('app-lab-language'));

  it('starts in German', () => {
    const { result } = render();
    expect(result.current.intl.formatMessage(run)).toBe('Starten');
    expect(document.documentElement.lang).toBe('de');
  });

  it('switches to English and remembers it', () => {
    const { result, unmount } = render();
    act(() => result.current.i18n.setCurrentLocale(Locales.ENGLISH));
    expect(result.current.intl.formatMessage(run)).toBe('Run');
    unmount();
    expect(render().result.current.intl.formatMessage(run)).toBe('Run');
  });

  it('shows the English text when a translation is missing', () => {
    const { result } = render();
    expect(
      result.current.intl.formatMessage({
        ...run,
        id: 'not.translated',
        defaultMessage: 'Only English',
      }),
    ).toBe('Only English');
  });

  it('ignores an unknown stored language', () => {
    localStorage.setItem('app-lab-language', 'xx');
    expect(render().result.current.i18n.currentLocale).toBe(Locales.GERMAN);
  });
});
