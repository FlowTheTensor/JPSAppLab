// `path` is relative to the opened folder, with forward slashes.
export type LocalNode = { name: string; path: string; isDir: boolean };

export type LocalFolderErrorCode =
  | 'ERR_LOCAL_NOT_OPENED'
  | 'ERR_LOCAL_NOT_TEXT'
  | 'ERR_LOCAL_TOO_LARGE'
  | 'ERR_LOCAL_CHANGED'
  | 'ERR_LOCAL_EXISTS'
  | 'ERR_LOCAL_NAME'
  | 'ERR_LOCAL_NO_ARCHIVE'
  | 'ERR_COPY_NOT_APP'
  | 'ERR_COPY_APP_YAML'
  | 'ERR_COPY_TOO_LARGE'
  | 'ERR_COPY_BOARD_FULL'
  | 'ERR_LOCAL_FAILED';

/** What an upload did. With `conflicts` it did nothing: these files were changed on the board. */
export type UploadResult = {
  appId: string;
  folder: string;
  conflicts: string[];
  written: number;
  deleted: number;
};

/** An unpacked app. With `hasModels` the archive has AI models that were left out. */
export type UnpackedApp = { folder: string; hasModels: boolean };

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
  /** Asks where to put the new app. Resolves to its folder, or to undefined when the user cancels. */
  createLocalApp(title: string, name: string): Promise<string | undefined>;
  /** Picks an App release (.ard) or an exported app (.zip). Resolves to undefined when the user cancels. */
  pickAppArchive(title: string): Promise<string | undefined>;
  /** Asks where to put the app and unpacks it into a new folder there. Resolves to undefined when the user cancels. */
  unpackLocalApp(
    title: string,
    archive: string,
  ): Promise<UnpackedApp | undefined>;
  /** Copies the app to the connected board. Changes made there are lost only with `force`. */
  uploadLocalFolder(root: string, force: boolean): Promise<UploadResult>;
  listBoardAppFolders(): Promise<string[]>;
  /** Asks where to put the copy. Resolves to its folder, or to undefined when the user cancels. */
  downloadBoardApp(title: string, folder: string): Promise<string | undefined>;
}
