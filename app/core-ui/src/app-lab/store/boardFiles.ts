import {
  getAppFileContent,
  saveAppFile,
  statAppPath,
} from '@cloud-editor-mono/domain/src/services/services-by-app/app-lab';
import { Board } from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { create } from 'zustand';

import {
  del,
  get as getStored,
  set as store,
} from '../services/persistentStore';

const STORE_PREFIX = 'jps:unsaved';
const MAX_TRIED = 3;

/** Text that is not on the board yet. It is kept on this computer until it is. */
export interface Draft {
  path: string;
  text: string;
  /** What the board held before the edit; undefined if that was never read. */
  base?: string;
  /** Texts whose way to the board broke off. The file there may hold the beginning of one. */
  tried: string[];
  /** The board holds something else than expected, so the user has to choose. */
  conflict?: 'changed' | 'missing';
}

interface BoardFilesStore {
  /** By absolute path on the board. */
  drafts: Record<string, Draft>;
}

export const useBoardFilesStore = create<BoardFilesStore>(() => ({
  drafts: {},
}));
const { getState, setState } = useBoardFilesStore;

type Settled = {
  path: string;
  /** The text now on the board, or undefined if the user chose the board's version. */
  saved?: string;
};
const listeners = new Set<(settled: Settled) => void>();

/** Calls back when a draft is on the board or given up. */
export const onDraftSettled = (
  listener: (settled: Settled) => void,
): (() => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

let boardKey: string | undefined;
let online = true;
// What the board held when a file was last read or saved.
const known = new Map<string, string>();
const settling = new Map<string, Promise<void>>();

// Boards set up from one image can share a serial number, so the name counts, too.
const keyOf = (board: Board): string =>
  `${STORE_PREFIX}:${board.name}:${board.serial || board.address}`;

const persist = (): void => {
  if (!boardKey) return;
  const drafts = Object.values(getState().drafts);
  const done = drafts.length ? store(boardKey, drafts) : del(boardKey);
  void Promise.resolve(done).catch((err) =>
    console.error('Failed to keep unsaved files', err),
  );
};

const putDraft = (draft: Draft): void => {
  setState(({ drafts }) => ({ drafts: { ...drafts, [draft.path]: draft } }));
  persist();
};

const dropDraft = (path: string): void => {
  setState(({ drafts }) => {
    const rest = { ...drafts };
    delete rest[path];
    return { drafts: rest };
  });
  persist();
};

const settled = (event: Settled): void =>
  listeners.forEach((listener) => listener(event));

export const hasDraft = (path: string): boolean => path in getState().drafts;

const write = async (path: string, text: string): Promise<void> => {
  await saveAppFile(path, text);
  known.set(path, text);
};

// A write that breaks off leaves the beginning of the text, possibly cut within a character.
const isBrokenOffWrite = (content: string, tried: string[]): boolean => {
  const start = content.replace(/\uFFFD+$/, '');
  return tried.some((text) => text.startsWith(start));
};

const settleNow = async (path: string): Promise<void> => {
  let draft = getState().drafts[path];
  while (draft && !draft.conflict) {
    const exists = await statAppPath(path);
    const content = exists ? await getAppFileContent(path) : undefined;
    // The user may have typed on in the meantime.
    draft = getState().drafts[path];
    if (!draft) return;
    const { text, base, tried } = draft;

    if (
      content === undefined ||
      (content !== text &&
        content !== base &&
        !isBrokenOffWrite(content, tried))
    ) {
      putDraft({
        ...draft,
        conflict: content === undefined ? 'missing' : 'changed',
      });
      return;
    }
    if (content !== text) {
      try {
        await write(path, text);
      } catch (err) {
        noteTried(path, text);
        throw err;
      }
    }
    known.set(path, text);

    draft = getState().drafts[path];
    if (draft?.text === text) {
      dropDraft(path);
      settled({ path, saved: text });
      return;
    }
    if (draft) putDraft({ ...draft, base: text, tried: [] });
  }
};

const noteTried = (path: string, text: string): void => {
  const draft = getState().drafts[path];
  if (!draft || draft.tried.includes(text)) return;
  putDraft({ ...draft, tried: [text, ...draft.tried].slice(0, MAX_TRIED) });
};

// One at a time per file.
const settle = (path: string): Promise<void> => {
  const running = settling.get(path);
  if (running) return running;
  const run = settleNow(path).finally(() => settling.delete(path));
  settling.set(path, run);
  return run;
};

/** Reads a file of the connected board. Text that is not on the board yet comes first. */
export const readBoardFile = async (path: string): Promise<string> => {
  const draft = getState().drafts[path];
  if (draft) return draft.text;
  const last = known.get(path);
  if (!online && last !== undefined) return last;
  const content = await getAppFileContent(path);
  known.set(path, content);
  return content;
};

/** Saves a file on the connected board. Rejects while the text is only on this computer. */
export const saveBoardFile = async (
  path: string,
  text: string,
): Promise<void> => {
  const draft = getState().drafts[path];
  if (draft || !online) {
    putDraft({
      ...(draft ?? { path, base: known.get(path), tried: [] }),
      text,
    });
    if (online) await settle(path);
    if (hasDraft(path)) throw new Error('the file is not on the board yet');
    return;
  }
  const base = known.get(path);
  try {
    await write(path, text);
  } catch (err) {
    // A newer save may have failed first.
    const newer = getState().drafts[path];
    putDraft(newer ?? { path, text, base, tried: [] });
    noteTried(path, text);
    throw err;
  }
};

/** From now on edits stay on this computer. */
export const setBoardFilesOffline = (): void => {
  online = false;
};

/**
 * Saves what is still missing on `board`, also from an earlier start of the app. Resolves to the number of files saved;
 * files that were changed on the board in the meantime get a `conflict` instead.
 */
export const setBoardFilesOnline = async (board: Board): Promise<number> => {
  const key = keyOf(board);
  if (key !== boardKey) {
    const stored = (await getStored<Draft[]>(key)) ?? [];
    // A save that failed before the board was known here belongs to the board before.
    known.clear();
    boardKey = key;
    setState({
      drafts: Object.fromEntries(stored.map((draft) => [draft.path, draft])),
    });
  }
  online = true;

  const paths = Object.keys(getState().drafts);
  const results = await Promise.allSettled(paths.map(settle));
  results.forEach((result) => {
    if (result.status === 'rejected') {
      console.error('Failed to save a kept file', result.reason);
    }
  });
  return paths.filter((path) => !hasDraft(path)).length;
};

/** Settles a file that was changed on both sides. */
export const resolveDraft = async (
  path: string,
  keepMine: boolean,
): Promise<void> => {
  const draft = getState().drafts[path];
  if (!draft) return;
  if (!keepMine) {
    known.delete(path);
    dropDraft(path);
    settled({ path });
    return;
  }
  await write(path, draft.text);
  if (getState().drafts[path]?.text === draft.text) {
    dropDraft(path);
    settled({ path, saved: draft.text });
    return;
  }
  const newer = getState().drafts[path];
  putDraft({ ...newer, base: draft.text, tried: [], conflict: undefined });
  await settle(path);
};
