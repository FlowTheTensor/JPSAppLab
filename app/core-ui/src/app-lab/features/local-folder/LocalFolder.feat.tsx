import { createLocalApp } from '@cloud-editor-mono/domain/src/services/services-by-app/app-lab';
import { jpsSchoolLogo } from '@cloud-editor-mono/images/assets/images';
import {
  Button,
  ButtonAppearance,
  ButtonSize,
  ButtonVariant,
  useI18n,
} from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { DeleteTreeItemDialog } from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { useEffect, useState } from 'react';

import { useBoardLifecycleStore } from '../../store/boardLifecycle';
import { sendAppLabNotification } from '../notifications';
import { twinMessages } from '../twin/messages';
import BoardAppsDialog from './BoardAppsDialog';
import BoardUpload from './BoardUpload';
import { CIRCUIT_FILE } from './circuit';
import styles from './local-folder.module.scss';
import LocalEditor from './LocalEditor';
import LocalFileTree from './LocalFileTree';
import {
  closeLocalFolder,
  createLocalNode,
  deleteLocalNode,
  errorCode,
  flushLocalFiles,
  loadSketch,
  parentOf,
  pickAndShowLocalFolder,
  refreshLocalFolder,
  renameLocalNode,
  restoreLocalFolder,
  selectLocalFile,
  showLocalFolder,
  unpackAndShowLocalApp,
  useLocalFolderStore,
} from './localFolder.store';
import LocalNameDialog from './LocalNameDialog';
import { localFolderMessages as messages } from './messages';
import Simulation from './Simulation';
import { useLocalError } from './useLocalError';

type DialogKind =
  | 'file'
  | 'folder'
  | 'rename'
  | 'delete'
  | 'new-app'
  | 'from-board';

const folderName = (root: string): string =>
  root.split(/[\\/]/).filter(Boolean).pop() ?? root;

/** Edits a folder on this computer. Works without a board and next to a connected one. */
const LocalFolder: React.FC = () => {
  const { formatMessage } = useI18n();
  const formatError = useLocalError();
  const { root, recent, files, selected, focused, error } =
    useLocalFolderStore();
  const board = useBoardLifecycleStore((state) => state.selectedConnectedBoard);
  const [dialog, setDialog] = useState<DialogKind>();
  // The sketch in the simulation, which is open while there is one.
  const [simulated, setSimulated] = useState<string>();
  const closeDialog = (): void => setDialog(undefined);

  useEffect(() => {
    void restoreLocalFolder().then(refreshLocalFolder);
    const refresh = (): void => void refreshLocalFolder();
    const flush = (): void => void flushLocalFiles();
    window.addEventListener('focus', refresh);
    window.addEventListener('blur', flush);
    window.addEventListener('beforeunload', flush);
    return (): void => {
      window.removeEventListener('focus', refresh);
      window.removeEventListener('blur', flush);
      window.removeEventListener('beforeunload', flush);
      flush();
    };
  }, []);

  useEffect(() => setSimulated(undefined), [root]);

  const simulate = async (): Promise<void> => {
    try {
      const sketch = await loadSketch(CIRCUIT_FILE);
      if (!sketch) {
        sendAppLabNotification({
          message: formatMessage(twinMessages.noSketch),
          variant: 'warning',
        });
        return;
      }
      setSimulated(sketch);
      await selectLocalFile(sketch);
    } catch (err) {
      useLocalFolderStore.setState({ error: errorCode(err) });
    }
  };

  const notice = error && (
    <div role="alert" className={styles['notice']}>
      {formatError(error)}
    </div>
  );
  const pick = (): void =>
    void pickAndShowLocalFolder(formatMessage(messages.open));

  const openArchive = async (): Promise<void> => {
    const app = await unpackAndShowLocalApp(
      formatMessage(messages.openArchive),
      formatMessage(messages.chooseParent),
    );
    if (!app) return;
    sendAppLabNotification({
      message: formatMessage(
        app.hasModels ? messages.unpackedNoModels : messages.unpacked,
        { folder: app.folder },
      ),
      variant: app.hasModels ? 'warning' : 'success',
      duration: app.hasModels ? 20000 : undefined,
    });
  };

  if (!root) {
    return (
      <div className={styles['start']}>
        {jpsSchoolLogo}
        <h1>{formatMessage(messages.title)}</h1>
        <p>{formatMessage(messages.intro)}</p>
        <div className={styles['start-actions']}>
          <Button size={ButtonSize.Large} onClick={pick}>
            {formatMessage(messages.open)}
          </Button>
          <Button
            size={ButtonSize.Large}
            variant={ButtonVariant.Secondary}
            onClick={(): void => void openArchive()}
          >
            {formatMessage(messages.openArchive)}
          </Button>
          <Button
            size={ButtonSize.Large}
            variant={ButtonVariant.Secondary}
            onClick={(): void => setDialog('new-app')}
          >
            {formatMessage(messages.newApp)}
          </Button>
          {board && (
            <Button
              size={ButtonSize.Large}
              variant={ButtonVariant.Secondary}
              onClick={(): void => setDialog('from-board')}
            >
              {formatMessage(messages.fromBoard)}
            </Button>
          )}
        </div>
        {notice}
        {recent.length > 0 && (
          <div className={styles['recent']}>
            <h2>{formatMessage(messages.recent)}</h2>
            {recent.map((path) => (
              <button
                key={path}
                type="button"
                title={path}
                onClick={(): void => void showLocalFolder(path)}
              >
                <strong>{folderName(path)}</strong>
                <span>{path}</span>
              </button>
            ))}
          </div>
        )}
        {dialog === 'new-app' && (
          <LocalNameDialog
            title={formatMessage(messages.newApp)}
            hint={formatMessage(messages.newAppHint)}
            onSubmit={async (name): Promise<void> => {
              const created = await createLocalApp(
                formatMessage(messages.chooseParent),
                name,
              );
              if (created) await showLocalFolder(created);
            }}
            onClose={closeDialog}
          />
        )}
        {dialog === 'from-board' && board && (
          <BoardAppsDialog boardName={board.name} onClose={closeDialog} />
        )}
      </div>
    );
  }

  const file = selected ? files[selected] : undefined;
  // New files go next to the marked file, or into the marked folder.
  const dir = focused
    ? focused.isDir
      ? focused.path
      : parentOf(focused.path)
    : '';
  const where = formatMessage(messages.where, {
    folder: dir ? `${folderName(root)}/${dir}` : folderName(root),
  });

  return (
    <div className={styles['workspace']}>
      <aside className={styles['side']}>
        <div className={styles['root']}>
          <strong title={root}>{folderName(root)}</strong>
          <Button
            size={ButtonSize.XSmall}
            variant={ButtonVariant.Secondary}
            onClick={(): void => void closeLocalFolder()}
          >
            {formatMessage(messages.openOther)}
          </Button>
        </div>
        <BoardUpload key={root} />
        <div className={styles['upload']}>
          <span>
            {formatMessage(
              simulated ? twinMessages.noPython : twinMessages.hint,
            )}
          </span>
          <Button
            size={ButtonSize.XSmall}
            variant={ButtonVariant.Secondary}
            onClick={(): void =>
              simulated ? setSimulated(undefined) : void simulate()
            }
          >
            {formatMessage(
              simulated ? twinMessages.close : twinMessages.simulate,
            )}
          </Button>
        </div>
        <div className={styles['actions']}>
          <Button
            size={ButtonSize.XSmall}
            variant={ButtonVariant.Secondary}
            onClick={(): void => setDialog('file')}
          >
            {formatMessage(messages.newFile)}
          </Button>
          <Button
            size={ButtonSize.XSmall}
            variant={ButtonVariant.Secondary}
            onClick={(): void => setDialog('folder')}
          >
            {formatMessage(messages.newFolder)}
          </Button>
          <Button
            size={ButtonSize.XSmall}
            variant={ButtonVariant.Secondary}
            disabled={!focused}
            onClick={(): void => setDialog('rename')}
          >
            {formatMessage(messages.rename)}
          </Button>
          <Button
            size={ButtonSize.XSmall}
            variant={ButtonVariant.Secondary}
            appearance={ButtonAppearance.Destructive}
            disabled={!focused}
            onClick={(): void => setDialog('delete')}
          >
            {formatMessage(messages.delete)}
          </Button>
        </div>
        {notice}
        <LocalFileTree />
      </aside>

      {selected && file ? (
        <LocalEditor key={file.instanceId} path={selected} file={file} />
      ) : (
        <div className={styles['hint']}>
          {jpsSchoolLogo}
          <p>{formatMessage(messages.pickFile)}</p>
        </div>
      )}

      {simulated && files[simulated] && (
        <Simulation key={simulated} sketchPath={simulated} />
      )}

      {(dialog === 'file' || dialog === 'folder') && (
        <LocalNameDialog
          title={formatMessage(
            dialog === 'file' ? messages.newFile : messages.newFolder,
          )}
          hint={where}
          onSubmit={(name): Promise<void> =>
            createLocalNode(dir, name, dialog === 'folder')
          }
          onClose={closeDialog}
        />
      )}
      {dialog === 'rename' && focused && (
        <LocalNameDialog
          title={formatMessage(messages.rename)}
          initialName={focused.name}
          onSubmit={(name): Promise<void> => renameLocalNode(focused, name)}
          onClose={closeDialog}
        />
      )}
      <DeleteTreeItemDialog
        logic={(): ReturnType<
          Parameters<typeof DeleteTreeItemDialog>[0]['logic']
        > => ({
          open: dialog === 'delete' && !!focused,
          fileName: focused?.name,
          isDirectory: !!focused?.isDir,
          confirmAction: async (): Promise<boolean> => {
            if (!focused) return true;
            try {
              await deleteLocalNode(focused);
            } catch (err) {
              useLocalFolderStore.setState({ error: errorCode(err) });
            }
            return true;
          },
          onOpenChange: closeDialog,
        })}
      />
    </div>
  );
};

export default LocalFolder;
