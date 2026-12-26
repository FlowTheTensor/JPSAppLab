import { openLinkExternal } from '@cloud-editor-mono/domain/src/services/services-by-app/app-lab';
import { useI18n } from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import clsx from 'clsx';

import { useBoardConnectionStore } from '../../store/boardConnection';
import { useBoardLifecycleStore } from '../../store/boardLifecycle';
import {
  useWorkspaceViewStore,
  WorkspaceView,
} from '../../store/workspaceView';
import { workspaceTabsMessages as messages } from './messages';
import styles from './workspace-tabs.module.scss';

const DIGITAL_TWIN_URL =
  'https://flowthetensor.github.io/ArduinoDigZwilling/#unoq';

/** Always on screen on a computer, so the user can go to another board or a local folder at any time. */
const WorkspaceTabs: React.FC = () => {
  const { formatMessage } = useI18n();
  const { view, setView } = useWorkspaceViewStore();
  const board = useBoardLifecycleStore((state) => state.selectedConnectedBoard);

  const isLost = useBoardConnectionStore(
    (state) => state.status !== 'connected',
  );

  const renderTab = (
    tab: WorkspaceView,
    label: string,
    className?: string,
  ): React.ReactElement => (
    <button
      type="button"
      className={clsx(
        styles['tab'],
        view === tab && styles['selected'],
        className,
      )}
      aria-current={view === tab ? 'page' : undefined}
      onClick={(): void => setView(tab)}
    >
      {label}
    </button>
  );

  return (
    <nav className={styles['tabs']} aria-label={formatMessage(messages.label)}>
      {renderTab('local', formatMessage(messages.local))}
      {renderTab('direct', formatMessage(messages.direct))}
      {renderTab('network', formatMessage(messages.network))}
      <button
        type="button"
        role="link"
        className={clsx(styles['tab'], styles['twin'])}
        title={formatMessage(messages.twinHint)}
        onClick={(): void => openLinkExternal(DIGITAL_TWIN_URL)}
      >
        {formatMessage(messages.twin)} ↗
      </button>
      {board &&
        renderTab(
          'board',
          formatMessage(isLost ? messages.lostBoard : messages.board, {
            name: board.name,
          }),
          clsx(styles['board'], isLost && styles['lost']),
        )}
    </nav>
  );
};

export default WorkspaceTabs;
