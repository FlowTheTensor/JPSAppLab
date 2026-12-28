import {
  AppLabDialog,
  Button,
  ButtonAppearance,
  ButtonSize,
  ButtonVariant,
  useI18n,
} from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';

import { useBoardConnectionStore } from '../../store/boardConnection';
import { useBoardLifecycleStore } from '../../store/boardLifecycle';
import { useWorkspaceViewStore } from '../../store/workspaceView';
import styles from './local-folder.module.scss';
import { localFolderMessages as messages } from './messages';
import { useBoardUpload } from './useBoardUpload';
import { useLocalError } from './useLocalError';

const SHOWN_CONFLICTS = 8;

/** The buttons that bring the open folder to the connected board. */
const BoardUpload: React.FC = () => {
  const { formatMessage } = useI18n();
  const formatError = useLocalError();
  const board = useBoardLifecycleStore((state) => state.selectedConnectedBoard);
  const isLost = useBoardConnectionStore(
    (state) => state.status !== 'connected',
  );
  const setView = useWorkspaceViewStore((state) => state.setView);
  const { isUploading, error, asking, changed, seconds, upload, reset } =
    useBoardUpload();

  if (!board) {
    return (
      <div className={styles['upload']}>
        <span>{formatMessage(messages.uploadNoBoard)}</span>
        <Button
          size={ButtonSize.XSmall}
          variant={ButtonVariant.Secondary}
          onClick={(): void => setView('direct')}
        >
          {formatMessage(messages.connectBoard)}
        </Button>
      </div>
    );
  }

  const errorText = isLost
    ? formatMessage(messages.uploadBoardLost)
    : error === 'unsaved'
    ? formatMessage(messages.errorUploadUnsaved)
    : error === 'ERR_LOCAL_FAILED'
    ? formatMessage(messages.errorUpload)
    : error && formatError(error);
  const conflicts = asking?.result.conflicts ?? [];

  return (
    <div className={styles['upload']}>
      <span>{formatMessage(messages.uploadTarget, { board: board.name })}</span>
      <div className={styles['actions']}>
        <Button
          size={ButtonSize.XSmall}
          disabled={isUploading || isLost}
          onClick={(): void => void upload(true)}
        >
          {formatMessage(messages.uploadAndRun)}
        </Button>
        <Button
          size={ButtonSize.XSmall}
          variant={ButtonVariant.Secondary}
          disabled={isUploading || isLost}
          onClick={(): void => void upload(false)}
        >
          {formatMessage(messages.upload)}
        </Button>
      </div>
      <span role="status">
        {isUploading
          ? formatMessage(messages.uploading)
          : changed !== undefined &&
            formatMessage(messages.uploaded, {
              count: changed,
              seconds: seconds,
            })}
      </span>
      {errorText && (
        <span role="alert" className={styles['error']}>
          {errorText}
        </span>
      )}
      <AppLabDialog
        open={!!asking}
        onOpenChange={reset}
        title={formatMessage(messages.conflictTitle)}
        classes={{ body: styles['dialog-body'] }}
        footer={
          <>
            <Button
              variant={ButtonVariant.Secondary}
              appearance={ButtonAppearance.Destructive}
              onClick={(): void => void upload(!!asking?.run, true)}
            >
              {formatMessage(messages.conflictReplace)}
            </Button>
            <Button autoFocus onClick={reset}>
              {formatMessage(messages.cancel)}
            </Button>
          </>
        }
      >
        <span>
          {formatMessage(messages.conflictText, {
            folder: asking?.result.folder,
          })}
        </span>
        <ul>
          {conflicts.slice(0, SHOWN_CONFLICTS).map((path) => (
            <li key={path}>{path}</li>
          ))}
          {conflicts.length > SHOWN_CONFLICTS && (
            <li>
              {formatMessage(messages.conflictMore, {
                count: conflicts.length - SHOWN_CONFLICTS,
              })}
            </li>
          )}
        </ul>
      </AppLabDialog>
    </div>
  );
};

export default BoardUpload;
