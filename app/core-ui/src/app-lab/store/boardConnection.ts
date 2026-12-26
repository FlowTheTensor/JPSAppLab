import { reconnectBoard } from '@cloud-editor-mono/domain/src/services/services-by-app/app-lab';
import { Board } from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { create } from 'zustand';

import { setBoardFilesOffline, setBoardFilesOnline } from './boardFiles';
import { useBoardLifecycleStore } from './boardLifecycle';

// The last pause repeats. A whole class can lose the Wi-Fi at once, so it is not a short one.
const PAUSES_S = [1, 2, 5, 10, 20, 30];

// Trying again would not help: the password was changed, or the address belongs to another board now.
const FINAL_ERRORS = ['ERR_HOST_AUTH', 'ERR_HOST_OTHER_BOARD'] as const;
type FinalError = typeof FINAL_ERRORS[number];

interface BoardConnectionStore {
  /** `waiting` for the next attempt; `stopped` after an error that needs the user. */
  status: 'connected' | 'waiting' | 'trying' | 'stopped';
  retryAt?: number;
  error?: FinalError;
  /** The number of files saved when the connection came back. */
  savedFiles?: number;
}

export const useBoardConnectionStore = create<BoardConnectionStore>(() => ({
  status: 'connected',
}));
const { getState, setState } = useBoardConnectionStore;

export const isBoardLost = (): boolean => getState().status !== 'connected';

let attempts = 0;
let timer: ReturnType<typeof setTimeout> | undefined;
// A result of an attempt counts only while its number is the current one.
let current = 0;

const finalError = (err: unknown): FinalError | undefined => {
  const text = err instanceof Error ? err.message : String(err);
  return FINAL_ERRORS.find((code) => text.includes(code));
};

const waitForNextAttempt = (): void => {
  const pause = PAUSES_S[Math.min(attempts, PAUSES_S.length - 1)] * 1000;
  attempts += 1;
  setState({ status: 'waiting', retryAt: Date.now() + pause });
  clearTimeout(timer);
  timer = setTimeout(() => void reconnectNow(), pause);
};

/** Tries at once instead of waiting for the next attempt. */
export const reconnectNow = async (): Promise<void> => {
  const { status } = getState();
  if (status === 'connected' || status === 'trying') return;
  clearTimeout(timer);
  const attempt = ++current;
  setState({ status: 'trying', retryAt: undefined, error: undefined });
  try {
    const board = await reconnectBoard();
    if (attempt !== current) return;
    const { selectedConnectedBoard: known, setSelectedConnectedBoard } =
      useBoardLifecycleStore.getState();
    // The router can give a board another address. Otherwise it stays the same object: a new one counts as a switch.
    if (known && board.address !== known.address) {
      setSelectedConnectedBoard({ ...known, address: board.address });
    }
    await boardIsConnected(known ?? board);
  } catch (err) {
    if (attempt !== current) return;
    const error = finalError(err);
    if (error) setState({ status: 'stopped', error });
    else waitForNextAttempt();
  }
};

/** Call when the connection broke. The app stays as it is and tries to connect again. */
export const boardIsLost = (): void => {
  if (isBoardLost()) return;
  setBoardFilesOffline();
  useBoardLifecycleStore.getState().setBoardIsReachable(false);
  attempts = 0;
  setState({ savedFiles: undefined, error: undefined });
  waitForNextAttempt();
};

/** Call when `board` is connected, for the first time or again. */
export const boardIsConnected = async (board: Board): Promise<void> => {
  clearTimeout(timer);
  current += 1;
  const wasLost = isBoardLost();
  setState({ status: 'connected', retryAt: undefined, error: undefined });
  useBoardLifecycleStore.getState().setBoardIsReachable(true);
  const savedFiles = await setBoardFilesOnline(board);
  if (wasLost || savedFiles > 0) setState({ savedFiles });
};
