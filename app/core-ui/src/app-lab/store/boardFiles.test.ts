import { Board } from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const m = vi.hoisted(() => ({
  files: new Map<string, string>(),
  stored: new Map<string, unknown>(),
  // What a write that breaks off leaves behind.
  breaksOff: undefined as number | undefined,
}));

vi.mock(
  '@cloud-editor-mono/domain/src/services/services-by-app/app-lab',
  () => ({
    statAppPath: async (path: string): Promise<unknown> =>
      m.files.has(path) ? { isDir: false } : null,
    getAppFileContent: async (path: string): Promise<string> =>
      m.files.get(path) ?? '',
    saveAppFile: async (path: string, text: string): Promise<void> => {
      if (m.breaksOff !== undefined) {
        m.files.set(path, text.slice(0, m.breaksOff));
        throw new Error('connection lost');
      }
      m.files.set(path, text);
    },
  }),
);
vi.mock('../services/persistentStore', () => ({
  get: async (key: string): Promise<unknown> => m.stored.get(key),
  set: async (key: string, value: unknown): Promise<void> => {
    m.stored.set(key, value);
  },
  del: async (key: string): Promise<void> => {
    m.stored.delete(key);
  },
}));

const PATH = '/apps/blink/python/main.py';
const auq01 = { name: 'auq-01', serial: 's1', address: '10.0.0.1' } as Board;
const auq02 = { name: 'auq-02', serial: 's1', address: '10.0.0.2' } as Board;

type BoardFiles = typeof import('./boardFiles');
// A new module is a new start of the app.
const start = async (board = auq01): Promise<BoardFiles> => {
  vi.resetModules();
  const files = await import('./boardFiles');
  await files.setBoardFilesOnline(board);
  return files;
};

describe('boardFiles', () => {
  beforeEach(() => {
    m.files.clear();
    m.stored.clear();
    m.breaksOff = undefined;
    m.files.set(PATH, 'old');
  });

  const editOffline = async (files: BoardFiles): Promise<void> => {
    await files.readBoardFile(PATH);
    files.setBoardFilesOffline();
    await expect(files.saveBoardFile(PATH, 'new')).rejects.toThrow();
  };

  it('keeps an edit while the board is lost and saves it afterwards', async () => {
    const files = await start();
    const settled = vi.fn();
    files.onDraftSettled(settled);
    await editOffline(files);
    expect(m.files.get(PATH)).toBe('old');
    expect(await files.readBoardFile(PATH)).toBe('new');

    expect(await files.setBoardFilesOnline(auq01)).toBe(1);
    expect(m.files.get(PATH)).toBe('new');
    expect(settled).toHaveBeenCalledWith({ path: PATH, saved: 'new' });
    expect(m.stored.size).toBe(0);
  });

  it('shows a file that was read before while the board is lost', async () => {
    const files = await start();
    await files.readBoardFile(PATH);
    files.setBoardFilesOffline();
    m.files.clear();
    expect(await files.readBoardFile(PATH)).toBe('old');
  });

  it('saves an edit of an earlier start, but only on the same board', async () => {
    await editOffline(await start());
    await start(auq02);
    expect(m.files.get(PATH)).toBe('old');
    await start(auq01);
    expect(m.files.get(PATH)).toBe('new');
  });

  it('asks when the file was changed on the board, and keeps either version', async () => {
    for (const keepMine of [true, false]) {
      m.files.set(PATH, 'old');
      const files = await start();
      await editOffline(files);
      m.files.set(PATH, 'theirs');
      expect(await files.setBoardFilesOnline(auq01)).toBe(0);
      expect(files.useBoardFilesStore.getState().drafts[PATH].conflict).toBe(
        'changed',
      );
      // Typing on must not answer the question.
      await expect(files.saveBoardFile(PATH, 'newer')).rejects.toThrow();
      expect(m.files.get(PATH)).toBe('theirs');

      await files.resolveDraft(PATH, keepMine);
      expect(m.files.get(PATH)).toBe(keepMine ? 'newer' : 'theirs');
      expect(await files.readBoardFile(PATH)).toBe(m.files.get(PATH));
      expect(files.hasDraft(PATH)).toBe(false);
    }
  });

  it('asks when the file is gone from the board', async () => {
    const files = await start();
    await editOffline(files);
    m.files.clear();
    await files.setBoardFilesOnline(auq01);
    expect(files.useBoardFilesStore.getState().drafts[PATH].conflict).toBe(
      'missing',
    );
  });

  it('repairs a file whose save broke off halfway without asking', async () => {
    const files = await start();
    await files.readBoardFile(PATH);
    m.breaksOff = 2;
    await expect(files.saveBoardFile(PATH, 'new text')).rejects.toThrow();
    expect(m.files.get(PATH)).toBe('ne');
    files.setBoardFilesOffline();
    await expect(files.saveBoardFile(PATH, 'other text')).rejects.toThrow();

    m.breaksOff = undefined;
    expect(await files.setBoardFilesOnline(auq01)).toBe(1);
    expect(m.files.get(PATH)).toBe('other text');
  });
});
