import { updateSketchSupport } from '@cloud-editor-mono/domain/src/services/services-by-app/app-lab';
import {
  Button,
  ButtonAppearance,
  ButtonSize,
  SettingsSection,
  Toggle,
  UpdaterStatus,
  useI18n,
} from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { useContext, useState } from 'react';
import { defineMessages } from 'react-intl';

import { UpdaterContext } from '../../providers/updater/updaterContext';
import { UpdateCheckResult } from '../../providers/updater/updaterContextProvider.logic';
import { useUpdateCheckStore } from '../../store/updateCheck';
import styles from './settings.module.scss';

const messages = defineMessages({
  automatic: {
    id: 'jps.settings.updates.automatic',
    defaultMessage: 'Look for updates when a board is connected',
    description: 'Label of the switch for the automatic search for updates',
  },
  automaticInfo: {
    id: 'jps.settings.updates.automaticInfo',
    defaultMessage:
      'While this is off, App Lab never looks for updates on its own and no update can stop you. This includes the help for writing sketches.',
    description: 'Explanation of the switch for the automatic search',
  },
  board: {
    id: 'jps.settings.updates.board',
    defaultMessage: 'Updates of the board',
    description: 'Label of the button that looks for updates',
  },
  search: {
    id: 'jps.settings.updates.search',
    defaultMessage: 'Look for updates now',
    description: 'Button that looks for updates',
  },
  searching: {
    id: 'jps.settings.updates.searching',
    defaultMessage: 'Looking for updates…',
    description: 'Button while it looks for updates',
  },
  noBoard: {
    id: 'jps.settings.updates.noBoard',
    defaultMessage: 'This needs a connected board with internet access.',
    description: 'Hint while it is not possible to look for updates',
  },
  none: {
    id: 'jps.settings.updates.none',
    defaultMessage: 'There are no updates for the board.',
    description: 'Result of the search for updates',
  },
  failed: {
    id: 'jps.settings.updates.failed',
    defaultMessage:
      'The search did not work. Check the internet connection of the board.',
    description: 'Result of the search for updates',
  },
});

const UpdateSettings: React.FC = () => {
  const { formatMessage } = useI18n();
  const { isAutomatic, setAutomatic } = useUpdateCheckStore();
  const { canStartUpdate, checkForUpdates, setStatus } =
    useContext(UpdaterContext);
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<UpdateCheckResult>();

  const search = async (): Promise<void> => {
    setIsSearching(true);
    setResult(undefined);
    // Can take minutes and stops nobody from working, so it runs in the background.
    updateSketchSupport().catch((err: unknown) =>
      console.error('Failed to update the help for sketches', err),
    );
    const found = await checkForUpdates(true);
    setIsSearching(false);
    setResult(found);
    // Opens the dialog that lists the updates and installs them only when told to.
    if (found === 'available') setStatus(UpdaterStatus.UpdateAvailable);
  };

  const hint = !canStartUpdate
    ? messages.noBoard
    : result === 'none'
    ? messages.none
    : result === 'failed'
    ? messages.failed
    : undefined;

  return (
    <>
      <section>
        <SettingsSection.Card>
          <SettingsSection.Row
            label={formatMessage(messages.automatic)}
            info={formatMessage(messages.automaticInfo)}
          >
            <Toggle
              isSelected={isAutomatic}
              aria-label={formatMessage(messages.automatic)}
              onChange={setAutomatic}
            />
          </SettingsSection.Row>
          <SettingsSection.Row label={formatMessage(messages.board)}>
            <div className={styles['search']}>
              <Button
                size={ButtonSize.XSmall}
                appearance={ButtonAppearance.LowContrast}
                disabled={!canStartUpdate || isSearching}
                onClick={(): void => void search()}
              >
                {formatMessage(
                  isSearching ? messages.searching : messages.search,
                )}
              </Button>
              {hint && <span role="status">{formatMessage(hint)}</span>}
            </div>
          </SettingsSection.Row>
        </SettingsSection.Card>
      </section>
      <SettingsSection.Divider space={40} />
    </>
  );
};

export default UpdateSettings;
