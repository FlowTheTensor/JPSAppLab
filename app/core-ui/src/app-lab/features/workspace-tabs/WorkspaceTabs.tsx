import { useI18n } from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import clsx from 'clsx';

import { useBoardLifecycleStore } from '../../store/boardLifecycle';
import {
  useWorkspaceViewStore,
  WorkspaceView,
} from '../../store/workspaceView';
import { workspaceTabsMessages as messages } from './messages';
import styles from './workspace-tabs.module.scss';

/** Always on screen on a computer, so the user can go to another board or a local folder at any time. */
const WorkspaceTabs: React.FC = () => {
  const { formatMessage } = useI18n();
  const { view, setView } = useWorkspaceViewStore();
  const board = useBoardLifecycleStore((state) => state.selectedConnectedBoard);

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
      {board &&
        renderTab(
          'board',
          formatMessage(messages.board, { name: board.name }),
          styles['board'],
        )}
    </nav>
  );
};

export default WorkspaceTabs;
