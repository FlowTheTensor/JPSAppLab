// `path` is relative to the opened folder, with forward slashes.
export type LocalNode = { name: string; path: string; isDir: boolean };

export type LocalFolderErrorCode =
  | 'ERR_LOCAL_NOT_OPENED'
  | 'ERR_LOCAL_NOT_TEXT'
  | 'ERR_LOCAL_TOO_LARGE'
  | 'ERR_LOCAL_CHANGED'
  | 'ERR_LOCAL_EXISTS'
  | 'ERR_LOCAL_NAME'
  | 'ERR_LOCAL_FAILED';

export class LocalFolderError extends Error {
  constructor(public readonly code: LocalFolderErrorCode, message: string) {
    super(message);
  }
}

/** Folders on this computer that the user opened, without a board. Every method rejects with a LocalFolderError. */
export interface LocalFolderService {
  /** Resolves to undefined when the user cancels the dialog. */
  pickLocalFolder(title: string): Promise<string | undefined>;
  getRecentLocalFolders(): Promise<string[]>;
  /** Opens a recent folder again and puts it first. */
  openLocalFolder(root: string): Promise<LocalNode[]>;
  listLocalFolder(root: string, path: string): Promise<LocalNode[]>;
  readLocalFile(root: string, path: string): Promise<string>;
  /** Rejects with ERR_LOCAL_CHANGED if the file no longer holds `base`. */
  writeLocalFile(
    root: string,
    path: string,
    content: string,
    base: string,
  ): Promise<void>;
  overwriteLocalFile(
    root: string,
    path: string,
    content: string,
  ): Promise<void>;
  createLocalPath(root: string, path: string, isDir: boolean): Promise<void>;
  renameLocalPath(root: string, from: string, to: string): Promise<void>;
  removeLocalPath(root: string, path: string): Promise<void>;
}
