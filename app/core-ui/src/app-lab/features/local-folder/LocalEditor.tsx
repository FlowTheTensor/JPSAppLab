import { EditorComponentsProvider } from '@cloud-editor-mono/ide-toolkit/lib/editor-components';
import {
  appLabEditorComponents,
  Button,
  ButtonSize,
  ButtonVariant,
  CodeEditor,
  CodeEditorLogic,
  CodeEditorText,
  useI18n,
  ViewInstances,
} from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { useCallback, useMemo } from 'react';

import { useEditorFontSizeStore } from '../../store/editorFontSize';
import styles from './local-folder.module.scss';
import {
  editLocalFile,
  isUnsaved,
  LocalFile,
  resolveLocalConflict,
  useLocalFolderStore,
} from './localFolder.store';
import { localFolderMessages as messages } from './messages';
import { useLocalError } from './useLocalError';

const noKeywords = (): undefined => undefined;

interface LocalEditorProps {
  path: string;
  file: LocalFile;
}

const LocalEditor: React.FC<LocalEditorProps> = ({
  path,
  file,
}: LocalEditorProps) => {
  const { formatMessage } = useI18n();
  const formatError = useLocalError();
  const files = useLocalFolderStore((state) => state.files);
  const fontSize = useEditorFontSizeStore((state) => state.fontSize);
  const { text, instanceId, error } = file;

  const setCode = useCallback(
    (doc: CodeEditorText) => editLocalFile(path, doc.toString()),
    [path],
  );
  // Each open file keeps its own undo history under its id.
  const instanceIds = Object.values(files)
    .map((f) => f.instanceId)
    .join();
  const codeInstanceIds = useMemo(() => instanceIds.split(','), [instanceIds]);

  const logic: CodeEditorLogic = () => ({
    getCode: () => text,
    getCodeExt: () => (path.includes('.') ? path.split('.').pop() : ''),
    getCodeInstanceId: () => instanceId,
    getFileId: () => path,
    setCode,
    codeInstanceIds,
    fontSize,
    readOnly: false,
    hasHeader: false,
  });

  const status = isUnsaved(file)
    ? error && !file.isSaving
      ? messages.notSaved
      : messages.saving
    : messages.saved;

  return (
    <section className={styles['editor']}>
      <header className={styles['editor-header']}>
        <span className={styles['name']}>{path}</span>
        <span className={styles['status']}>{formatMessage(status)}</span>
      </header>
      {error && (
        <div role="alert" className={styles['notice']}>
          <span>{formatError(error)}</span>
          {error === 'ERR_LOCAL_CHANGED' && (
            <>
              <Button
                size={ButtonSize.XSmall}
                onClick={(): void => void resolveLocalConflict(path, true)}
              >
                {formatMessage(messages.keepMine)}
              </Button>
              <Button
                size={ButtonSize.XSmall}
                variant={ButtonVariant.Secondary}
                onClick={(): void => void resolveLocalConflict(path, false)}
              >
                {formatMessage(messages.useOther)}
              </Button>
            </>
          )}
        </div>
      )}
      <div className={styles['code']}>
        <EditorComponentsProvider components={appLabEditorComponents}>
          <CodeEditor
            codeEditorLogic={logic}
            getKeywords={noKeywords}
            viewInstanceId={ViewInstances.LocalEditor}
          />
        </EditorComponentsProvider>
      </div>
    </section>
  );
};

export default LocalEditor;
