import {
  downloadBoardApp,
  listBoardAppFolders,
} from '@cloud-editor-mono/domain/src/services/services-by-app/app-lab';
import {
  AppLabDialog,
  useI18n,
} from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { useEffect, useState } from 'react';

import styles from './local-folder.module.scss';
import { errorCode, showLocalFolder } from './localFolder.store';
import { localFolderMessages as messages } from './messages';
import { useLocalError } from './useLocalError';

interface BoardAppsDialogProps {
  boardName: string;
  onClose: () => void;
}

/** Copies an app of the connected board to this computer and opens the copy. */
const BoardAppsDialog: React.FC<BoardAppsDialogProps> = ({
  boardName,
  onClose,
}: BoardAppsDialogProps) => {
  const { formatMessage } = useI18n();
  const formatError = useLocalError();
  const [apps, setApps] = useState<string[]>();
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState<string>();

  const fail = (err: unknown): void => {
    const code = errorCode(err);
    setError(
      code === 'ERR_LOCAL_FAILED'
        ? formatMessage(messages.errorUpload)
        : formatError(code),
    );
  };

  useEffect(() => {
    let isCurrent = true;
    listBoardAppFolders().then(
      (found) => isCurrent && setApps(found),
      (err) => isCurrent && fail(err),
    );
    return (): void => {
      isCurrent = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const get = async (folder: string): Promise<void> => {
    setIsBusy(true);
    setError(undefined);
    try {
      const root = await downloadBoardApp(
        formatMessage(messages.chooseParent),
        folder,
      );
      if (root) {
        await showLocalFolder(root);
        onClose();
      }
    } catch (err) {
      fail(err);
    }
    setIsBusy(false);
  };

  return (
    <AppLabDialog
      open
      onOpenChange={onClose}
      title={formatMessage(messages.fromBoard)}
      classes={{ body: styles['dialog-body'] }}
    >
      <span>{formatMessage(messages.fromBoardHint, { board: boardName })}</span>
      {(isBusy || (!apps && !error)) && (
        <span role="status">{formatMessage(messages.loading)}</span>
      )}
      {apps?.length === 0 && (
        <span>{formatMessage(messages.fromBoardEmpty)}</span>
      )}
      {error && (
        <span role="alert" className={styles['error']}>
          {error}
        </span>
      )}
      <div className={styles['board-apps']}>
        {apps?.map((folder) => (
          <button
            key={folder}
            type="button"
            disabled={isBusy}
            onClick={(): void => void get(folder)}
          >
            {folder}
          </button>
        ))}
      </div>
    </AppLabDialog>
  );
};

export default BoardAppsDialog;
