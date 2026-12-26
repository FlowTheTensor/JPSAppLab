import { LocalNode } from '@cloud-editor-mono/domain/src/services/services-by-app/app-lab';
import {
  CaretDown,
  FileOutline,
  FolderOutline,
} from '@cloud-editor-mono/images/assets/icons';
import { useI18n } from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import clsx from 'clsx';

import styles from './local-folder.module.scss';
import {
  activateLocalNode,
  isUnsaved,
  useLocalFolderStore,
} from './localFolder.store';
import { localFolderMessages as messages } from './messages';

const LocalFileTree: React.FC = () => {
  const { formatMessage } = useI18n();
  const { children, openDirs, files, selected, focused } =
    useLocalFolderStore();

  const renderNodes = (dir: string, level: number): React.ReactElement => (
    <ul className={styles['nodes']}>
      {(children[dir] ?? []).map((node: LocalNode) => {
        const isOpen = node.isDir && openDirs.includes(node.path);
        const file = files[node.path];
        return (
          <li key={node.path}>
            <button
              type="button"
              className={clsx(
                styles['node'],
                node.path === selected && styles['selected'],
                node.path === focused?.path && styles['focused'],
              )}
              style={{ paddingLeft: 8 + level * 16 }}
              aria-expanded={node.isDir ? isOpen : undefined}
              aria-current={node.path === selected ? 'true' : undefined}
              title={node.name}
              onClick={(): void => void activateLocalNode(node)}
            >
              <span
                className={clsx(
                  styles['caret'],
                  !node.isDir && styles['no-caret'],
                  !isOpen && styles['closed'],
                )}
              >
                <CaretDown />
              </span>
              {node.isDir ? <FolderOutline /> : <FileOutline />}
              <span className={styles['name']}>{node.name}</span>
              {file && isUnsaved(file) && (
                <span
                  className={styles['unsaved']}
                  aria-label={formatMessage(messages.notSaved)}
                />
              )}
            </button>
            {isOpen && renderNodes(node.path, level + 1)}
          </li>
        );
      })}
    </ul>
  );

  return (
    <nav className={styles['tree']} aria-label={formatMessage(messages.files)}>
      {children['']?.length === 0 ? (
        <p className={styles['hint']}>{formatMessage(messages.emptyFolder)}</p>
      ) : (
        renderNodes('', 0)
      )}
    </nav>
  );
};

export default LocalFileTree;
