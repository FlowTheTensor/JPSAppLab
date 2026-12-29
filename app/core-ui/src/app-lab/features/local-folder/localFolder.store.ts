import {
  createLocalPath,
  getRecentLocalFolders,
  listLocalFolder,
  LocalFolderError,
  LocalFolderErrorCode,
  LocalNode,
  openLocalFolder,
  overwriteLocalFile,
  pickAppArchive,
  pickLocalFolder,
  readLocalFile,
  removeLocalPath,
  renameLocalPath,
  UnpackedApp,
  unpackLocalApp,
  writeLocalFile,
} from '@cloud-editor-mono/domain/src/services/services-by-app/app-lab';
import { uniqueId } from 'lodash-es';
import { create } from 'zustand';

const SAVE_DELAY_MS = 1000;
const SESSION_KEY = 'jps:local-folder';
const FIRST_FILE = 'python/main.py';
const SKETCH_FILE = 'sketch/sketch.ino';

export interface LocalFile {
  // The text in the editor, with \n line ends.
  text: string;
  // What the file on the disk holds, as far as the app knows.
  base: string;
  // The file has \r\n line ends.
  crlf: boolean;
  // A new id makes the editor load `text` again.
  instanceId: string;
  isSaving?: boolean;
  error?: LocalFolderErrorCode;
}

interface LocalFolderState {
  recent: string[];
  root?: string;
  // The listed folders by path; the root is ''.
  children: Record<string, LocalNode[]>;
  openDirs: string[];
  files: Record<string, LocalFile>;
  // The file in the editor.
  selected?: string;
  // The file or folder that rename and delete apply to.
  focused?: LocalNode;
  error?: LocalFolderErrorCode | 'unsaved';
}

const EMPTY: LocalFolderState = {
  recent: [],
  root: undefined,
  children: {},
  openDirs: [],
  files: {},
  selected: undefined,
  focused: undefined,
  error: undefined,
};

export const useLocalFolderStore = create<LocalFolderState>(() => ({
  ...EMPTY,
}));
const { getState: get, setState: set } = useLocalFolderStore;

export const errorCode = (err: unknown): LocalFolderErrorCode => {
  if (err instanceof LocalFolderError) return err.code;
  console.error(err);
  return 'ERR_LOCAL_FAILED';
};

export const parentOf = (path: string): string =>
  path.includes('/') ? path.slice(0, path.lastIndexOf('/')) : '';

export const isUnsaved = (file: LocalFile): boolean =>
  toDisk(file) !== file.base;

const toDisk = ({ text, crlf }: LocalFile): string =>
  crlf ? text.replaceAll('\n', '\r\n') : text;

const fromDisk = (content: string): LocalFile => ({
  text: content.replaceAll('\r\n', '\n'),
  base: content,
  crlf: content.includes('\r\n'),
  instanceId: uniqueId('local'),
});

const updateFile = (path: string, change: Partial<LocalFile>): void =>
  set(({ files }) =>
    files[path]
      ? { files: { ...files, [path]: { ...files[path], ...change } } }
      : {},
  );

// One save at a time per file: a later one starts from what the earlier one wrote.
const saves = new Map<string, Promise<void>>();
const timers = new Map<string, ReturnType<typeof setTimeout>>();

const saveNow = async (path: string): Promise<void> => {
  const { root, files } = get();
  const file = files[path];
  // The user has to say which version to keep.
  if (!root || !file || file.error === 'ERR_LOCAL_CHANGED') return;
  if (!isUnsaved(file)) return;

  const content = toDisk(file);
  updateFile(path, { isSaving: true });
  try {
    await writeLocalFile(root, path, content, file.base);
    updateFile(path, { isSaving: false, base: content, error: undefined });
  } catch (err) {
    updateFile(path, { isSaving: false, error: errorCode(err) });
  }
};

const save = (path: string): Promise<void> => {
  clearTimeout(timers.get(path));
  timers.delete(path);
  const run = (saves.get(path) ?? Promise.resolve()).then(() => saveNow(path));
  saves.set(path, run);
  return run;
};

/** Saves every edit now. Resolves to false if one could not be saved. */
export const flushLocalFiles = async (): Promise<boolean> => {
  await Promise.all(Object.keys(get().files).map(save));
  return !Object.values(get().files).some(isUnsaved);
};

export const editLocalFile = (path: string, text: string): void => {
  updateFile(path, { text });
  clearTimeout(timers.get(path));
  timers.set(
    path,
    setTimeout(() => void save(path), SAVE_DELAY_MS),
  );
};

/** Settles a file that was changed outside the app. */
export const resolveLocalConflict = async (
  path: string,
  keepMine: boolean,
): Promise<void> => {
  const { root, files } = get();
  const file = files[path];
  if (!root || !file) return;
  try {
    if (keepMine) {
      const content = toDisk(file);
      await overwriteLocalFile(root, path, content);
      updateFile(path, { base: content, error: undefined });
      await save(path);
      await listDir(parentOf(path));
      return;
    }
    const content = await readLocalFile(root, path);
    set((state) => ({ files: { ...state.files, [path]: fromDisk(content) } }));
  } catch (err) {
    if (keepMine) {
      set({ error: errorCode(err) });
      return;
    }
    // The file is gone, and so is the version the user chose.
    dropPath(path);
    await refreshLocalFolder();
  }
};

const listDir = async (path: string): Promise<void> => {
  const { root } = get();
  if (!root) return;
  const nodes = await listLocalFolder(root, path);
  if (get().root === root) {
    set(({ children }) => ({ children: { ...children, [path]: nodes } }));
  }
};

const isBelow = (path: string, dir: string): boolean =>
  path === dir || path.startsWith(`${dir}/`);

const dropPath = (gone: string): void =>
  set(({ files, children, openDirs, selected, focused }) => {
    const keep = <T>(record: Record<string, T>): Record<string, T> =>
      Object.fromEntries(
        Object.entries(record).filter(([path]) => !isBelow(path, gone)),
      );
    return {
      files: keep(files),
      children: keep(children),
      openDirs: openDirs.filter((path) => !isBelow(path, gone)),
      selected: selected && isBelow(selected, gone) ? undefined : selected,
      focused: focused && isBelow(focused.path, gone) ? undefined : focused,
    };
  });

const loadFile = async (path: string): Promise<void> => {
  const { root, files } = get();
  if (!root || files[path]) return;
  const content = await readLocalFile(root, path);
  // Someone else may have loaded it meanwhile, and the user may have typed in it.
  if (get().root !== root || get().files[path]) return;
  set((state) => ({ files: { ...state.files, [path]: fromDisk(content) } }));
};

export const selectLocalFile = async (path: string): Promise<void> => {
  if (!get().root) return;
  set({ error: undefined, selected: path });
  try {
    await loadFile(path);
  } catch (err) {
    if (get().selected === path) {
      set({ selected: undefined, error: errorCode(err) });
    }
  }
};

export const activateLocalNode = async (node: LocalNode): Promise<void> => {
  set({ focused: node });
  if (!node.isDir) {
    await selectLocalFile(node.path);
    return;
  }
  const { openDirs } = get();
  if (openDirs.includes(node.path)) {
    set({ openDirs: openDirs.filter((path) => path !== node.path) });
    return;
  }
  set({ openDirs: [...openDirs, node.path], error: undefined });
  try {
    await listDir(node.path);
  } catch (err) {
    set({ error: errorCode(err) });
  }
};

export const loadRecentLocalFolders = async (): Promise<void> => {
  set({ recent: await getRecentLocalFolders() });
};

export const showLocalFolder = async (root: string): Promise<void> => {
  if (!(await flushLocalFiles())) {
    set({ error: 'unsaved' });
    return;
  }
  try {
    const top = await openLocalFolder(root);
    set({ ...EMPTY, recent: get().recent, root, children: { '': top } });
    await loadRecentLocalFolders();
    // An app: its program is what the user wants to see first.
    const python = top.find((node) => node.isDir && node.name === 'python');
    if (python) {
      await activateLocalNode(python);
      if (get().children.python?.some((node) => node.path === FIRST_FILE)) {
        await selectLocalFile(FIRST_FILE);
      }
      set({ focused: undefined });
    }
  } catch (err) {
    set({ error: errorCode(err) });
  }
};

/** Goes back to the page for opening a folder. */
export const closeLocalFolder = async (): Promise<void> => {
  if (!(await flushLocalFiles())) {
    set({ error: 'unsaved' });
    return;
  }
  set({ ...EMPTY, recent: get().recent });
};

export const pickAndShowLocalFolder = async (title: string): Promise<void> => {
  try {
    const root = await pickLocalFolder(title);
    if (root) await showLocalFolder(root);
  } catch (err) {
    set({ error: errorCode(err) });
  }
};

/** Unpacks an .ard or .zip file where the user wants it, and opens the app. */
export const unpackAndShowLocalApp = async (
  pickTitle: string,
  parentTitle: string,
): Promise<UnpackedApp | undefined> => {
  set({ error: undefined });
  try {
    const archive = await pickAppArchive(pickTitle);
    if (!archive) return undefined;
    const app = await unpackLocalApp(parentTitle, archive);
    if (app) await showLocalFolder(app.folder);
    return app;
  } catch (err) {
    set({ error: errorCode(err) });
    return undefined;
  }
};

/** Loads a sketch of the folder and `extra`, if there is such a file. Resolves to the path of the sketch. */
export const loadSketch = async (
  extra: string,
): Promise<string | undefined> => {
  await listDir('');
  const top = get().children[''] ?? [];
  if (top.some((node) => node.isDir && node.name === 'sketch')) {
    await listDir('sketch');
  }
  const sketches = [...(get().children.sketch ?? []), ...top].filter(
    (node) => !node.isDir && node.name.endsWith('.ino'),
  );
  const sketch =
    sketches.find((node) => node.path === SKETCH_FILE) ?? sketches[0];
  if (!sketch) return undefined;
  await loadFile(sketch.path);
  if (top.some((node) => !node.isDir && node.name === extra)) {
    await loadFile(extra);
  }
  return sketch.path;
};

// One after the other, so that the file is only created once and the last text wins.
let generated: Promise<void> = Promise.resolve();

/** Saves a file at the top of the folder that the app writes itself, and shows the new text in an editor that has it open. */
export const saveGeneratedFile = (
  path: string,
  text: string,
): Promise<void> => {
  const { root } = get();
  generated = generated.then(async () => {
    if (!root || get().root !== root) return;
    try {
      if (!get().files[path]) {
        await createLocalPath(root, path, false);
        await loadFile(path);
        await listDir('');
      }
      if (get().root !== root) return;
      updateFile(path, { instanceId: uniqueId('local') });
      editLocalFile(path, text);
    } catch (err) {
      set({ error: errorCode(err) });
    }
  });
  return generated;
};

/** Reads the folder again, for changes made outside the app. Edits that are not saved stay. */
export const refreshLocalFolder = async (): Promise<void> => {
  const { root, openDirs, files } = get();
  if (!root) return;
  await Promise.all(
    ['', ...openDirs].map((path) =>
      listDir(path).catch((err) => {
        if (path === '') set({ error: errorCode(err) });
        else dropPath(path);
      }),
    ),
  );
  await Promise.all(
    Object.entries(files).map(async ([path, file]) => {
      if (isUnsaved(file) || file.isSaving) return;
      const content = await readLocalFile(root, path).catch(() => undefined);
      // The user may have typed since.
      if (get().root !== root || get().files[path] !== file) return;
      if (content === undefined) dropPath(path);
      else if (content !== file.base) {
        set((state) => ({
          files: { ...state.files, [path]: fromDisk(content) },
        }));
      }
    }),
  );
};

const requireRoot = (): string => {
  const { root } = get();
  if (!root) throw new Error('no folder is open');
  return root;
};

/** Rejects with a LocalFolderError, for the dialog that asked for the name. */
export const createLocalNode = async (
  dir: string,
  name: string,
  isDir: boolean,
): Promise<void> => {
  const path = dir ? `${dir}/${name}` : name;
  await createLocalPath(requireRoot(), path, isDir);
  await listDir(dir);
  if (dir && !get().openDirs.includes(dir)) {
    set(({ openDirs }) => ({ openDirs: [...openDirs, dir] }));
  }
  set({ focused: { name, path, isDir } });
  if (!isDir) await selectLocalFile(path);
};

export const renameLocalNode = async (
  node: LocalNode,
  name: string,
): Promise<void> => {
  const root = requireRoot();
  if (name === node.name) return;
  const dir = parentOf(node.path);
  const to = dir ? `${dir}/${name}` : name;
  // An edit saved after the rename would go to the old name.
  await flushLocalFiles();
  await renameLocalPath(root, node.path, to);
  const moved = (path: string): string =>
    isBelow(path, node.path) ? to + path.slice(node.path.length) : path;
  const move = <T>(record: Record<string, T>): Record<string, T> =>
    Object.fromEntries(
      Object.entries(record).map(([path, value]) => [moved(path), value]),
    );
  const { files, children, openDirs, selected } = get();
  set({
    files: move(files),
    children: move(children),
    openDirs: openDirs.map(moved),
    selected: selected && moved(selected),
    focused: { ...node, name, path: to },
  });
  await refreshLocalFolder();
};

export const deleteLocalNode = async (node: LocalNode): Promise<void> => {
  const root = requireRoot();
  // A save still running would bring the file back.
  await Promise.all(
    Object.keys(get().files)
      .filter((path) => isBelow(path, node.path))
      .map(save),
  );
  await removeLocalPath(root, node.path);
  dropPath(node.path);
  await listDir(parentOf(node.path));
};

/** Call before the app reloads itself: saves the edits, and keeps the open folder and what could not be saved. */
export const keepLocalFolderForReload = async (): Promise<void> => {
  await flushLocalFiles();
  const { root, openDirs, files, selected } = get();
  if (!root) return;
  const unsaved = Object.fromEntries(
    Object.entries(files).filter(([, file]) => isUnsaved(file)),
  );
  sessionStorage.setItem(
    SESSION_KEY,
    JSON.stringify({ root, openDirs, files: unsaved, selected }),
  );
};

/** Opens what keepLocalFolderForReload kept. */
export const restoreLocalFolder = async (): Promise<void> => {
  await loadRecentLocalFolders();
  const kept = sessionStorage.getItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  if (!kept || get().root) return;
  const { selected, ...state } = JSON.parse(kept) as LocalFolderState;
  set(state);
  await refreshLocalFolder();
  if (selected) await selectLocalFile(selected);
};
