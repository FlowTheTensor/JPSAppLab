import { beforeEach, describe, expect, it, vi } from 'vitest';

const { disk, writes, unpack, LocalFolderError } = vi.hoisted(() => {
  class LocalFolderError extends Error {
    constructor(public code: string) {
      super(code);
    }
  }
  return {
    disk: new Map<string, string>(),
    writes: [] as string[],
    unpack: { archive: '' },
    LocalFolderError,
  };
});

// A small disk in memory, with the same rules as the backend.
vi.mock(
  '@cloud-editor-mono/domain/src/services/services-by-app/app-lab',
  () => {
    const list = async (_root: string, dir: string): Promise<unknown[]> => {
      const prefix = dir ? `${dir}/` : '';
      const names = new Map<string, boolean>();
      for (const path of disk.keys()) {
        if (!path.startsWith(prefix)) continue;
        const [name, ...rest] = path.slice(prefix.length).split('/');
        names.set(name, rest.length > 0);
      }
      return [...names].map(([name, isDir]) => ({
        name,
        path: prefix + name,
        isDir,
      }));
    };
    return {
      LocalFolderError,
      pickAppArchive: async () => {
        if (unpack.archive === 'broken.ard') {
          throw new LocalFolderError('ERR_LOCAL_NO_ARCHIVE');
        }
        return unpack.archive || undefined;
      },
      unpackLocalApp: async () => ({ folder: '/apps/dice', hasModels: true }),
      getRecentLocalFolders: async () => ['/apps/blink'],
      openLocalFolder: (root: string) => list(root, ''),
      listLocalFolder: list,
      readLocalFile: async (_root: string, path: string) => {
        const content = disk.get(path);
        if (content === undefined) {
          throw new LocalFolderError('ERR_LOCAL_FAILED');
        }
        return content;
      },
      writeLocalFile: async (
        _root: string,
        path: string,
        content: string,
        base: string,
      ) => {
        if (disk.get(path) !== base) {
          throw new LocalFolderError('ERR_LOCAL_CHANGED');
        }
        writes.push(content);
        disk.set(path, content);
      },
      overwriteLocalFile: async (
        _root: string,
        path: string,
        content: string,
      ) => disk.set(path, content),
      createLocalPath: async (_root: string, path: string) =>
        disk.set(path, ''),
      renameLocalPath: async (_root: string, from: string, to: string) => {
        for (const [path, content] of [...disk]) {
          if (path !== from && !path.startsWith(`${from}/`)) continue;
          disk.delete(path);
          disk.set(to + path.slice(from.length), content);
        }
      },
      removeLocalPath: async (_root: string, path: string) => disk.delete(path),
    };
  },
);

import {
  createLocalNode,
  deleteLocalNode,
  editLocalFile,
  flushLocalFiles,
  keepLocalFolderForReload,
  loadSketch,
  refreshLocalFolder,
  renameLocalNode,
  resolveLocalConflict,
  restoreLocalFolder,
  saveGeneratedFile,
  showLocalFolder,
  unpackAndShowLocalApp,
  useLocalFolderStore,
} from './localFolder.store';

const MAIN = 'python/main.py';
const state = (): ReturnType<typeof useLocalFolderStore.getState> =>
  useLocalFolderStore.getState();

describe('local folder', () => {
  beforeEach(async () => {
    sessionStorage.clear();
    useLocalFolderStore.setState({ root: undefined, files: {} });
    disk.clear();
    writes.length = 0;
    disk.set('app.yaml', 'name: Blink');
    disk.set(MAIN, 'a\r\nb');
    await showLocalFolder('/apps/blink');
  });

  it('opens an app with its program and keeps the line ends when saving', async () => {
    expect(state().selected).toBe(MAIN);
    expect(state().files[MAIN].text).toBe('a\nb');
    editLocalFile(MAIN, 'a\nb\nc');
    expect(await flushLocalFiles()).toBe(true);
    expect(disk.get(MAIN)).toBe('a\r\nb\r\nc');
  });

  it('saves by itself after a pause, once', async () => {
    vi.useFakeTimers();
    editLocalFile(MAIN, 'x');
    editLocalFile(MAIN, 'xy');
    await vi.advanceTimersByTimeAsync(1100);
    vi.useRealTimers();
    expect(writes).toEqual(['xy']);
  });

  it('asks which version to keep when the file was changed outside', async () => {
    disk.set(MAIN, 'outside');
    editLocalFile(MAIN, 'mine');
    expect(await flushLocalFiles()).toBe(false);
    expect(state().files[MAIN].error).toBe('ERR_LOCAL_CHANGED');
    expect(disk.get(MAIN)).toBe('outside');

    // Another folder would drop the edit.
    await showLocalFolder('/apps/other');
    expect(state().root).toBe('/apps/blink');
    expect(state().error).toBe('unsaved');

    await resolveLocalConflict(MAIN, true);
    expect(disk.get(MAIN)).toBe('mine');
    expect(await flushLocalFiles()).toBe(true);
  });

  it('takes the version from the disk when the user wants that', async () => {
    disk.set(MAIN, 'outside');
    editLocalFile(MAIN, 'mine');
    await flushLocalFiles();
    await resolveLocalConflict(MAIN, false);
    expect(state().files[MAIN].text).toBe('outside');
    expect(state().files[MAIN].error).toBeUndefined();
  });

  it('shows outside changes to a file without edits', async () => {
    disk.set(MAIN, 'outside');
    await refreshLocalFolder();
    expect(state().files[MAIN].text).toBe('outside');
  });

  it('saves an edit under the new name after a folder is renamed', async () => {
    editLocalFile(MAIN, 'mine');
    await renameLocalNode(
      { name: 'python', path: 'python', isDir: true },
      'code',
    );
    expect(state().selected).toBe('code/main.py');
    expect(disk.get('code/main.py')).toBe('mine');
    editLocalFile('code/main.py', 'later');
    await flushLocalFiles();
    expect(disk.get('code/main.py')).toBe('later');
    expect(disk.has(MAIN)).toBe(false);
  });

  it('opens a new file and does not bring a deleted one back', async () => {
    await createLocalNode('python', 'new.py', false);
    expect(state().selected).toBe('python/new.py');
    editLocalFile('python/new.py', 'x');
    await deleteLocalNode({
      name: 'new.py',
      path: 'python/new.py',
      isDir: false,
    });
    await flushLocalFiles();
    expect(disk.has('python/new.py')).toBe(false);
    expect(state().selected).toBeUndefined();
  });

  it('keeps an edit that cannot be saved across a reload', async () => {
    disk.set(MAIN, 'outside');
    editLocalFile(MAIN, 'mine');
    await keepLocalFolderForReload();
    useLocalFolderStore.setState({
      root: undefined,
      files: {},
      selected: undefined,
    });

    await restoreLocalFolder();
    expect(state().root).toBe('/apps/blink');
    expect(state().selected).toBe(MAIN);
    expect(state().files[MAIN].text).toBe('mine');
    expect(state().files[MAIN].error).toBe('ERR_LOCAL_CHANGED');
  });

  it('opens an unpacked app, and says when the file has none', async () => {
    unpack.archive = '';
    expect(await unpackAndShowLocalApp('pick', 'where')).toBeUndefined();
    expect(state().root).toBe('/apps/blink');

    unpack.archive = 'broken.ard';
    expect(await unpackAndShowLocalApp('pick', 'where')).toBeUndefined();
    expect(state().error).toBe('ERR_LOCAL_NO_ARCHIVE');

    unpack.archive = 'dice.ard';
    expect(await unpackAndShowLocalApp('pick', 'where')).toEqual({
      folder: '/apps/dice',
      hasModels: true,
    });
    expect(state()).toMatchObject({ root: '/apps/dice', error: undefined });
  });

  it('finds the sketch of an app and of a plain sketch folder', async () => {
    expect(await loadSketch('schaltung.json')).toBeUndefined();
    disk.set('blink.ino', 'plain');
    expect(await loadSketch('schaltung.json')).toBe('blink.ino');
    disk.set('sketch/a.ino', 'other');
    disk.set('sketch/sketch.ino', 'app');
    disk.set('schaltung.json', '{}');
    expect(await loadSketch('schaltung.json')).toBe('sketch/sketch.ino');
    expect(state().files['sketch/sketch.ino'].text).toBe('app');
    expect(state().files['schaltung.json'].text).toBe('{}');
    // The user still sees the file they chose.
    expect(state().selected).toBe(MAIN);
  });

  it('creates a generated file once and keeps the last text', async () => {
    await Promise.all([
      saveGeneratedFile('schaltung.json', '1'),
      saveGeneratedFile('schaltung.json', '12'),
    ]);
    await flushLocalFiles();
    expect(disk.get('schaltung.json')).toBe('12');
    expect(state().children[''].map(({ name }) => name)).toContain(
      'schaltung.json',
    );

    const late = saveGeneratedFile('schaltung.json', '3');
    useLocalFolderStore.setState({ root: '/apps/other', files: {} });
    await late;
    expect(disk.get('schaltung.json')).toBe('12');
  });
});
