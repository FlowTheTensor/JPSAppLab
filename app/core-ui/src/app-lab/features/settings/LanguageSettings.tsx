import { LANGUAGES, LocaleType } from '@cloud-editor-mono/common';
import {
  Select,
  SettingsSection,
  useI18n,
} from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { useContext } from 'react';
import { defineMessages } from 'react-intl';

import { I18nContext } from '../../../common/providers/i18n/i18nContext';

const messages = defineMessages({
  language: {
    id: 'appLabSettings.language',
    defaultMessage: 'Language',
    description: 'Label of the interface language setting',
  },
});

const languageItems = Object.entries(LANGUAGES).map(([id, { name }]) => ({
  id,
  label: name,
}));

const LanguageSettings: React.FC = () => {
  const { formatMessage } = useI18n();
  const { currentLocale, setCurrentLocale } = useContext(I18nContext);

  return (
    <>
      <section>
        <SettingsSection.Card>
          <SettingsSection.Row label={formatMessage(messages.language)}>
            <Select
              aria-label={formatMessage(messages.language)}
              size="small"
              items={languageItems}
              value={currentLocale}
              onChange={(key): void => setCurrentLocale(key as LocaleType)}
            />
          </SettingsSection.Row>
        </SettingsSection.Card>
      </section>
      <SettingsSection.Divider space={40} />
    </>
  );
};

export default LanguageSettings;
