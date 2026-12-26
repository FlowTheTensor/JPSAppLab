import {
  LocalFolderError,
  LocalFolderErrorCode,
  LocalFolderService,
  LocalNode,
} from '@cloud-editor-mono/domain/src/services/services-by-app/app-lab';

import {
  CreateLocalPath,
  GetRecentLocalFolders,
  ListLocalFolder,
  OpenLocalFolder,
  OverwriteLocalFile,
  PickLocalFolder,
  ReadLocalFile,
  RemoveLocalPath,
  RenameLocalPath,
  WriteLocalFile,
} from '../../wailsjs/go/app/App';
import { fs } from '../../wailsjs/go/models';

// The backend sends a coded error as JSON text.
export const toLocalFolderError = (err: unknown): LocalFolderError => {
  const text = err instanceof Error ? err.message : String(err);
  try {
    const { code, message } = JSON.parse(text) as {
      code: LocalFolderErrorCode;
      message: string;
    };
    if (code) return new LocalFolderError(code, message);
  } catch {
    // An error without a code.
  }
  return new LocalFolderError('ERR_LOCAL_FAILED', text);
};

const coded = async <T>(call: Promise<T>): Promise<T> => {
  try {
    return await call;
  } catch (err) {
    throw toLocalFolderError(err);
  }
};

const mapNodes = (nodes: fs.FSNode[] | null): LocalNode[] =>
  (nodes ?? []).map(({ name, path, isDir }) => ({ name, path, isDir }));

export const pickLocalFolder: LocalFolderService['pickLocalFolder'] = async (
  title,
) => (await coded(PickLocalFolder(title))) || undefined;

export const getRecentLocalFolders: LocalFolderService['getRecentLocalFolders'] =
  async () => (await coded(GetRecentLocalFolders())) ?? [];

export const openLocalFolder: LocalFolderService['openLocalFolder'] = async (
  root,
) => mapNodes(await coded(OpenLocalFolder(root)));

export const listLocalFolder: LocalFolderService['listLocalFolder'] = async (
  root,
  path,
) => mapNodes(await coded(ListLocalFolder(root, path)));

export const readLocalFile: LocalFolderService['readLocalFile'] = (
  root,
  path,
) => coded(ReadLocalFile(root, path));

export const writeLocalFile: LocalFolderService['writeLocalFile'] = (
  root,
  path,
  content,
  base,
) => coded(WriteLocalFile(root, path, content, base));

export const overwriteLocalFile: LocalFolderService['overwriteLocalFile'] = (
  root,
  path,
  content,
) => coded(OverwriteLocalFile(root, path, content));

export const createLocalPath: LocalFolderService['createLocalPath'] = (
  root,
  path,
  isDir,
) => coded(CreateLocalPath(root, path, isDir));

export const renameLocalPath: LocalFolderService['renameLocalPath'] = (
  root,
  from,
  to,
) => coded(RenameLocalPath(root, from, to));

export const removeLocalPath: LocalFolderService['removeLocalPath'] = (
  root,
  path,
) => coded(RemoveLocalPath(root, path));
