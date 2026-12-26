import { Board } from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const m = vi.hoisted(() => ({
  reconnectBoard: vi.fn(),
  setBoardFilesOnline: vi.fn(async () => 2),
}));
vi.mock(
  '@cloud-editor-mono/domain/src/services/services-by-app/app-lab',
  () => ({ reconnectBoard: m.reconnectBoard }),
);
vi.mock('./boardFiles', () => ({
  setBoardFilesOffline: vi.fn(),
  setBoardFilesOnline: m.setBoardFilesOnline,
}));

import {
  boardIsConnected,
  boardIsLost,
  reconnectNow,
  useBoardConnectionStore,
} from './boardConnection';
import { useBoardLifecycleStore } from './boardLifecycle';

const board = { name: 'auq-01', serial: 's1', address: '10.0.0.1' } as Board;
const status = (): string => useBoardConnectionStore.getState().status;

describe('boardConnection', () => {
  beforeEach(async () => {
    vi.useFakeTimers();
    m.reconnectBoard.mockReset();
    await boardIsConnected(board);
    useBoardLifecycleStore.setState({ selectedConnectedBoard: board });
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('tries again after growing pauses until the board is back', async () => {
    m.reconnectBoard.mockRejectedValue(
      new Error('{"code":"ERR_HOST_NOT_FOUND"}'),
    );
    boardIsLost();
    expect(useBoardLifecycleStore.getState().boardIsReachable).toBe(false);
    for (const [index, seconds] of [1, 2, 5, 10, 20, 30, 30].entries()) {
      await vi.advanceTimersByTimeAsync(seconds * 1000 - 1);
      expect(m.reconnectBoard).toHaveBeenCalledTimes(index);
      await vi.advanceTimersByTimeAsync(1);
      expect(m.reconnectBoard).toHaveBeenCalledTimes(index + 1);
    }

    m.reconnectBoard.mockResolvedValue({ ...board });
    await reconnectNow();
    expect(status()).toBe('connected');
    expect(useBoardConnectionStore.getState().savedFiles).toBe(2);
    const { selectedConnectedBoard, boardIsReachable } =
      useBoardLifecycleStore.getState();
    expect(boardIsReachable).toBe(true);
    // The same object: anything else would load every app again.
    expect(selectedConnectedBoard).toBe(board);
  });

  it('stops when only the user can help', async () => {
    m.reconnectBoard.mockRejectedValue(new Error('{"code":"ERR_HOST_AUTH"}'));
    boardIsLost();
    await vi.advanceTimersByTimeAsync(120_000);
    expect(m.reconnectBoard).toHaveBeenCalledOnce();
    expect(status()).toBe('stopped');
  });

  it('ignores an attempt that ends after the user connected to a board', async () => {
    let fail = (_err: Error): void => undefined;
    m.reconnectBoard.mockReturnValue(
      new Promise((_resolve, reject) => (fail = reject)),
    );
    boardIsLost();
    await vi.advanceTimersByTimeAsync(1000);
    expect(status()).toBe('trying');
    await boardIsConnected({ ...board, name: 'auq-02' });
    fail(new Error('late'));
    await vi.advanceTimersByTimeAsync(60_000);
    expect(status()).toBe('connected');
    expect(m.reconnectBoard).toHaveBeenCalledOnce();
  });
});
