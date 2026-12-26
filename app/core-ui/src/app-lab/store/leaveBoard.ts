import { requestBoardSwitch } from '@cloud-editor-mono/ai-assistant';
import {
  codeSubjectDebounceInterval,
  waitForSavedFiles,
} from '@cloud-editor-mono/domain/src/services/services-by-app/app-lab';
import { create } from 'zustand';

import { isBoardLost } from './boardConnection';
import { useBoardLifecycleStore } from './boardLifecycle';

// An edit is saved one second after the last key, and the way to the board takes a moment.
const SAVE_TIMEOUT_MS = 5000;

interface LeaveBoardStore {
  /** The switch that LeaveBoardDialog asks about. */
  pending?: () => void;
  setPending: (pending?: () => void) => void;
}

export const useLeaveBoardStore = create<LeaveBoardStore>((set) => ({
  pending: undefined,
  setPending: (pending): void => set({ pending }),
}));

const switchWhenSaved = async (
  switchBoard: () => Promise<void>,
): Promise<void> => {
  if (isBoardLost()) {
    // Unsaved files are kept on this computer for the lost board; the last keystrokes get there after this time.
    await new Promise((resolve) =>
      setTimeout(resolve, codeSubjectDebounceInterval + 100),
    );
    await switchBoard();
    return;
  }
  // Without a connected board no file can be saved, so there is nothing to wait for.
  if (
    !useBoardLifecycleStore.getState().selectedConnectedBoard ||
    (await waitForSavedFiles(SAVE_TIMEOUT_MS))
  ) {
    await switchBoard();
    return;
  }
  useLeaveBoardStore.getState().setPending(() => void switchBoard());
};

/**
 * Runs `switchBoard`, which connects to another board. Asks first when the agent is mid-turn, and when the last edits
 * cannot be saved on the current board: a save that ran after the switch would go to the wrong board.
 */
export const leaveBoard = async (
  switchBoard: () => Promise<void>,
): Promise<void> => {
  const agentIsIdle = requestBoardSwitch({
    currentBoardName:
      useBoardLifecycleStore.getState().selectedConnectedBoard?.name,
    confirm: (): void => {
      void switchWhenSaved(switchBoard);
    },
  });
  if (agentIsIdle) await switchWhenSaved(switchBoard);
};
