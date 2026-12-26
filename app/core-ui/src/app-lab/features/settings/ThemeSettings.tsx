import {
  Select,
  SettingsSection,
  useI18n,
} from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { defineMessages } from 'react-intl';

import { AppLabTheme, useThemeStore } from '../../providers/theme/theme';

const messages = defineMessages({
  theme: {
    id: 'appLabSettings.theme',
    defaultMessage: 'Appearance',
    description: 'Label of the setting that picks the dark or light theme',
  },
  dark: {
    id: 'appLabSettings.themeDark',
    defaultMessage: 'Dark',
    description: 'Name of the dark theme',
  },
  light: {
    id: 'appLabSettings.themeLight',
    defaultMessage: 'Light (for projectors)',
    description: 'Name of the light theme',
  },
});

const ThemeSettings: React.FC = () => {
  const { formatMessage } = useI18n();
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  return (
    <>
      <section>
        <SettingsSection.Card>
          <SettingsSection.Row label={formatMessage(messages.theme)}>
            <Select
              aria-label={formatMessage(messages.theme)}
              size="small"
              items={[
                { id: 'dark', label: formatMessage(messages.dark) },
                { id: 'light', label: formatMessage(messages.light) },
              ]}
              value={theme}
              onChange={(key): void => setTheme(key as AppLabTheme)}
            />
          </SettingsSection.Row>
        </SettingsSection.Card>
      </section>
      <SettingsSection.Divider space={40} />
    </>
  );
};

export default ThemeSettings;
