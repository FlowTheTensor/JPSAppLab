import {
  Button,
  ButtonSize,
  ButtonVariant,
  PageLayout,
  useI18n,
} from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { defineMessages } from 'react-intl';

import { useWorkspaceViewStore } from '../../store/workspaceView';
import { SettingsContent } from './Settings.feat';
import styles from './settings.module.scss';

const messages = defineMessages({
  title: {
    id: 'jps.settings.title',
    defaultMessage: 'Settings',
    description: 'Title of the settings opened with the gear at the top',
  },
  close: {
    id: 'jps.settings.close',
    defaultMessage: 'Close',
    description: 'Button that closes the settings',
  },
  noBoard: {
    id: 'jps.settings.noBoard',
    defaultMessage:
      'The settings of the board appear here as soon as a board is connected.',
    description: 'Hint in the settings while no board is connected',
  },
});

interface SettingsViewProps {
  hasBoard: boolean;
}

/** The settings over whatever is open, also without a board. */
const SettingsView: React.FC<SettingsViewProps> = ({
  hasBoard,
}: SettingsViewProps) => {
  const { formatMessage } = useI18n();
  const toggleSettings = useWorkspaceViewStore((state) => state.toggleSettings);

  return (
    <PageLayout
      header={
        <div className={styles['view-header']}>
          <h1>{formatMessage(messages.title)}</h1>
          <Button
            size={ButtonSize.XSmall}
            variant={ButtonVariant.Secondary}
            onClick={toggleSettings}
          >
            {formatMessage(messages.close)}
          </Button>
        </div>
      }
    >
      {!hasBoard && (
        <p className={styles['no-board']}>{formatMessage(messages.noBoard)}</p>
      )}
      <SettingsContent hasBoard={hasBoard} />
    </PageLayout>
  );
};

export default SettingsView;
