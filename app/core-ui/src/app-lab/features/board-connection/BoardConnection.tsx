import {
  AppLabDialog,
  Button,
  ButtonAppearance,
  ButtonSize,
  ButtonVariant,
  snackbar,
  useI18n,
} from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { useEffect, useState } from 'react';

import {
  reconnectNow,
  useBoardConnectionStore,
} from '../../store/boardConnection';
import { resolveDraft, useBoardFilesStore } from '../../store/boardFiles';
import { useBoardLifecycleStore } from '../../store/boardLifecycle';
import { useWorkspaceViewStore } from '../../store/workspaceView';
import styles from './board-connection.module.scss';
import { boardConnectionMessages as messages } from './messages';

const useSecondsUntil = (time?: number): number => {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!time) return;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(timer);
  }, [time]);
  return time ? Math.max(1, Math.ceil((time - now) / 1000)) : 0;
};

const LostBanner: React.FC<{ name: string }> = ({ name }: { name: string }) => {
  const { formatMessage } = useI18n();
  const { status, retryAt, error } = useBoardConnectionStore();
  const setView = useWorkspaceViewStore((state) => state.setView);
  const seconds = useSecondsUntil(retryAt);

  const text =
    error === 'ERR_HOST_AUTH'
      ? messages.wrongPassword
      : error === 'ERR_HOST_OTHER_BOARD'
      ? messages.otherBoard
      : messages.lost;

  return (
    <div className={styles['banner']}>
      <span role="status">{formatMessage(text, { name })}</span>
      <span className={styles['attempt']}>
        {status === 'trying'
          ? formatMessage(messages.connecting)
          : status === 'waiting' &&
            formatMessage(messages.nextAttempt, { seconds })}
      </span>
      {status === 'stopped' ? (
        <Button
          size={ButtonSize.XSmall}
          onClick={(): void => setView('direct')}
        >
          {formatMessage(messages.connectAgain)}
        </Button>
      ) : (
        <Button
          size={ButtonSize.XSmall}
          disabled={status === 'trying'}
          onClick={(): void => void reconnectNow()}
        >
          {formatMessage(messages.reconnect)}
        </Button>
      )}
    </div>
  );
};

/** Asks, one file after the other, which version to keep. */
const DraftConflict: React.FC = () => {
  const { formatMessage } = useI18n();
  const draft = useBoardFilesStore(({ drafts }) =>
    Object.values(drafts).find(({ conflict }) => conflict),
  );
  const [isBusy, setIsBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  if (!draft) return null;

  const resolve = async (keepMine: boolean): Promise<void> => {
    setIsBusy(true);
    setFailed(false);
    try {
      await resolveDraft(draft.path, keepMine);
    } catch (err) {
      console.error('Failed to save the kept version', err);
      setFailed(true);
    } finally {
      setIsBusy(false);
    }
  };
  const isMissing = draft.conflict === 'missing';

  return (
    <AppLabDialog
      open
      // Only an answer closes it.
      closeable={false}
      title={formatMessage(messages.conflictTitle)}
      footer={
        <>
          <Button
            variant={ButtonVariant.Secondary}
            appearance={ButtonAppearance.Destructive}
            disabled={isBusy}
            onClick={(): void => void resolve(false)}
          >
            {formatMessage(isMissing ? messages.discard : messages.keepBoard)}
          </Button>
          <Button
            autoFocus
            disabled={isBusy}
            onClick={(): void => void resolve(true)}
          >
            {formatMessage(messages.keepMine)}
          </Button>
        </>
      }
    >
      <span>
        {formatMessage(
          isMissing ? messages.conflictMissing : messages.conflictChanged,
          // The app's folder and the path in it say enough.
          { path: draft.path.split('/ArduinoApps/').pop() },
        )}
      </span>
      {failed && (
        <span role="alert" className={styles['error']}>
          {formatMessage(messages.saveFailed)}
        </span>
      )}
    </AppLabDialog>
  );
};

/** Says that the board is lost, and settles the files when it is back. */
const BoardConnection: React.FC = () => {
  const { formatMessage } = useI18n();
  const board = useBoardLifecycleStore((state) => state.selectedConnectedBoard);
  const view = useWorkspaceViewStore((state) => state.view);
  const { status, savedFiles } = useBoardConnectionStore();
  const isLost = status !== 'connected';
  const name = board?.name ?? '';

  useEffect(() => {
    if (savedFiles === undefined) return;
    useBoardConnectionStore.setState({ savedFiles: undefined });
    snackbar({
      message: formatMessage(savedFiles > 0 ? messages.saved : messages.back, {
        name,
        count: savedFiles,
      }),
      variant: 'success',
    });
  }, [formatMessage, name, savedFiles]);

  if (isLost) return view === 'board' ? <LostBanner name={name} /> : null;
  return <DraftConflict />;
};

export default BoardConnection;
