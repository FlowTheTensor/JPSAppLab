import { Board } from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { ReactElement, ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { HIDE_NETWORK_BOARD_SINCE, RECENT_HOSTS } from '../constants';
import { useBoardLifecycleStore } from '../store/boardLifecycle';
import { useBoards } from './useBoards';

const handlers = new Map<string, () => Promise<void> | void>();
const stored = new Map<string, unknown>();
const reloadApp = vi.fn();
const connectToHost = vi.fn<(host: string, pw: string) => Promise<Board>>();
const scanNetworkBoards = vi.fn<() => Promise<void>>();
const stopNetworkScan = vi.fn<() => Promise<void>>();

vi.mock(
  '@cloud-editor-mono/domain/src/services/services-by-app/app-lab',
  async () => ({
    ...(await vi.importActual<object>(
      '@cloud-editor-mono/domain/src/services/services-by-app/app-lab',
    )),
    eventsOn: (
      event: string,
      handler: () => Promise<void> | void,
    ): (() => void) => {
      handlers.set(event, handler);
      return (): void => {
        handlers.delete(event);
      };
    },
    getBoards: async (): Promise<Board[]> => [],
    isBoard: async (): Promise<boolean> => false,
    boardNeedsImageUpdate: async (): Promise<boolean> => false,
    reloadApp: (): void => reloadApp(),
    connectToHost: (host: string, pw: string): Promise<Board> =>
      connectToHost(host, pw),
    scanNetworkBoards: (): Promise<void> => scanNetworkBoards(),
    stopNetworkScan: (): Promise<void> => stopNetworkScan(),
  }),
);

vi.mock('../services/persistentStore', () => ({
  get: async (key: string): Promise<unknown> => stored.get(key),
  set: async (key: string, value: unknown): Promise<void> => {
    stored.set(key, value);
  },
  del: async (key: string): Promise<void> => {
    stored.delete(key);
  },
}));

const board = (overrides: Partial<Board>): Board => ({
  id: 'id',
  name: 'name',
  type: 'Arduino Uno Q',
  fqbn: 'fqbn',
  connectionType: 'Network',
  protocol: 'network',
  serial: '',
  address: '192.168.1.10',
  ...overrides,
});

const wrapper = ({ children }: { children: ReactNode }): ReactElement => (
  <QueryClientProvider client={new QueryClient()}>
    {children}
  </QueryClientProvider>
);

const loseBoard = async (lost: Board): Promise<void> => {
  useBoardLifecycleStore.setState({
    selectedConnectedBoard: lost,
    boardIsFlashing: false,
  });
  renderHook(() => useBoards(), { wrapper });
  await waitFor(() => expect(handlers.has('board:lost')).toBe(true));
  await act(async () => {
    await handlers.get('board:lost')?.();
  });
};

describe('useBoards on board:lost', () => {
  beforeEach(() => {
    handlers.clear();
    stored.clear();
    reloadApp.mockClear();
  });

  // mDNS lists the lost network board until its record times out, so filterBoards must hide it after the reload.
  it('records a lost network board by address before it reloads', async () => {
    await loseBoard(board({}));

    expect(stored.get(`${HIDE_NETWORK_BOARD_SINCE}-192.168.1.10`)).toEqual(
      expect.any(Number),
    );
    expect(reloadApp).toHaveBeenCalledOnce();
  });

  it('records nothing for a lost USB board', async () => {
    await loseBoard(
      board({ connectionType: 'USB', protocol: 'serial', serial: 'abc' }),
    );

    expect(
      [...stored.keys()].some((k) => k.startsWith(HIDE_NETWORK_BOARD_SINCE)),
    ).toBe(false);
    expect(reloadApp).toHaveBeenCalledOnce();
  });
});

describe('useBoards connecting by name', () => {
  beforeEach(() => {
    stored.clear();
    connectToHost.mockReset();
    scanNetworkBoards.mockReset();
    useBoardLifecycleStore.setState({ selectedConnectedBoard: undefined });
  });

  const render = (): { current: ReturnType<typeof useBoards> } =>
    renderHook(() => useBoards(), { wrapper }).result;

  it('selects the board without a password dialog and remembers the name', async () => {
    const connected = board({ serial: 's-1', name: 'auq-01' });
    connectToHost.mockResolvedValue(connected);
    stored.set(RECENT_HOSTS, ['auq-02.local', 'auq-01.local']);
    stored.set(`${HIDE_NETWORK_BOARD_SINCE}-192.168.1.10`, Date.now());
    const dialogShown: boolean[] = [];
    const { result } = renderHook(
      () => {
        const boards = useBoards();
        dialogShown.push(boards.showBoardConnPswPrompt);
        return boards;
      },
      { wrapper },
    );

    await act(() =>
      result.current.hostConnection.connectToHost(' AUQ-01.local', 'pw'),
    );

    expect(connectToHost).toHaveBeenCalledWith(' AUQ-01.local', 'pw');
    expect(result.current.selectedBoard).toEqual(connected);
    expect(result.current.connToBoardCompleted).toBe(true);
    expect(dialogShown).not.toContain(true);
    expect(stored.get(RECENT_HOSTS)).toEqual(['auq-01.local', 'auq-02.local']);
    expect(stored.has(`${HIDE_NETWORK_BOARD_SINCE}-192.168.1.10`)).toBe(false);
  });

  it('reports why it failed and does not remember the name', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    connectToHost.mockRejectedValue(
      '{"code":"ERR_HOST_NOT_FOUND","message":"no device"}',
    );
    const result = render();

    await act(() => result.current.hostConnection.connectToHost('auq-9', 'pw'));

    expect(result.current.hostConnection.connectError).toBe('not-found');
    expect(result.current.hostConnection.isConnecting).toBe(false);
    expect(result.current.selectedBoard).toBeUndefined();
    expect(stored.has(RECENT_HOSTS)).toBe(false);
  });

  it('searches the network only when asked to, until stopped', async () => {
    let endScan = (): void => undefined;
    scanNetworkBoards.mockReturnValue(
      new Promise<void>((resolve) => (endScan = resolve)),
    );
    stopNetworkScan.mockImplementation(async () => endScan());
    const result = render();
    await waitFor(() =>
      expect(result.current.hostConnection.recentHosts).toEqual([]),
    );
    expect(scanNetworkBoards).not.toHaveBeenCalled();

    act(() => void result.current.hostConnection.scanNetwork());
    expect(result.current.hostConnection.scanStatus).toBe('scanning');

    await act(() => result.current.hostConnection.stopNetworkScan());

    expect(scanNetworkBoards).toHaveBeenCalledOnce();
    await waitFor(() =>
      expect(result.current.hostConnection.scanStatus).toBe('done'),
    );
  });
});
