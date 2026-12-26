import { beforeEach, describe, expect, it, vi } from 'vitest';

const requestBoardSwitch = vi.hoisted(() => vi.fn());
const waitForSavedFiles = vi.hoisted(() => vi.fn());
vi.mock('@cloud-editor-mono/ai-assistant', () => ({ requestBoardSwitch }));
vi.mock(
  '@cloud-editor-mono/domain/src/services/services-by-app/app-lab',
  () => ({ waitForSavedFiles }),
);

import { useBoardLifecycleStore } from './boardLifecycle';
import { leaveBoard, useLeaveBoardStore } from './leaveBoard';

describe('leaveBoard', () => {
  const switchBoard = vi.fn(async () => undefined);

  beforeEach(() => {
    vi.clearAllMocks();
    requestBoardSwitch.mockReturnValue(true);
    waitForSavedFiles.mockResolvedValue(true);
    useLeaveBoardStore.setState({ pending: undefined });
    useBoardLifecycleStore.setState({
      selectedConnectedBoard: { name: 'auq-01' } as never,
    });
  });

  it('switches once everything is saved', async () => {
    let saved = (_ok: boolean): void => undefined;
    waitForSavedFiles.mockReturnValue(new Promise((r) => (saved = r)));
    const left = leaveBoard(switchBoard);
    expect(switchBoard).not.toHaveBeenCalled();
    saved(true);
    await left;
    expect(switchBoard).toHaveBeenCalledOnce();
  });

  it('asks before edits are lost', async () => {
    waitForSavedFiles.mockResolvedValue(false);
    await leaveBoard(switchBoard);
    expect(switchBoard).not.toHaveBeenCalled();
    useLeaveBoardStore.getState().pending?.();
    expect(switchBoard).toHaveBeenCalledOnce();
  });

  it('waits for the answer when the agent is working', async () => {
    requestBoardSwitch.mockReturnValue(false);
    await leaveBoard(switchBoard);
    expect(switchBoard).not.toHaveBeenCalled();
    requestBoardSwitch.mock.calls[0][0].confirm();
    await vi.waitFor(() => expect(switchBoard).toHaveBeenCalledOnce());
  });
});
