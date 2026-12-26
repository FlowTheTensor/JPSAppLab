import {
  connectToHost as apiConnectToHost,
  scanNetworkBoards,
  stopNetworkScan as apiStopNetworkScan,
} from '@cloud-editor-mono/domain/src/services/services-by-app/app-lab';
import {
  Board,
  HostConnection,
  HostConnectionError,
} from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useState } from 'react';

import { RECENT_HOSTS } from '../constants';
import { get, set } from '../services/persistentStore';

const MAX_RECENT_HOSTS = 5;

// Codes of HostError in internal/board/host.go.
const ERRORS_BY_CODE: Record<string, HostConnectionError> = {
  ERR_HOST_INVALID: 'invalid-name',
  ERR_HOST_NOT_FOUND: 'not-found',
  ERR_HOST_UNREACHABLE: 'unreachable',
  ERR_HOST_AUTH: 'wrong-password',
  ERR_HOST_TIMEOUT: 'timeout',
  ERR_HOST_NOT_A_BOARD: 'not-a-board',
};

// The backend sends a coded error as JSON text.
export const toHostConnectionError = (err: unknown): HostConnectionError => {
  const text = err instanceof Error ? err.message : err;
  if (typeof text !== 'string') return 'failed';
  try {
    const { code } = JSON.parse(text) as { code?: string };
    return (code && ERRORS_BY_CODE[code]) || 'failed';
  } catch {
    return 'failed';
  }
};

export const useHostConnection = (
  onConnected: (board: Board) => Promise<void>,
): HostConnection => {
  const queryClient = useQueryClient();
  const [recentHosts, setRecentHosts] = useState<string[]>();
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectError, setConnectError] = useState<HostConnectionError>();
  const [scanStatus, setScanStatus] =
    useState<HostConnection['scanStatus']>('idle');

  useEffect(() => {
    get<string[]>(RECENT_HOSTS).then((hosts) => setRecentHosts(hosts ?? []));
  }, []);

  const connectToHost = useCallback(
    async (host: string, password: string): Promise<void> => {
      setIsConnecting(true);
      setConnectError(undefined);
      try {
        const board = await apiConnectToHost(host, password);
        const name = host.trim().toLowerCase();
        const hosts = [
          name,
          ...((await get<string[]>(RECENT_HOSTS)) ?? []).filter(
            (h) => h !== name,
          ),
        ].slice(0, MAX_RECENT_HOSTS);
        await set(RECENT_HOSTS, hosts);
        setRecentHosts(hosts);
        await onConnected(board);
        void queryClient.invalidateQueries({ queryKey: ['boards'] });
      } catch (err) {
        console.error('Failed to connect by name', err);
        setConnectError(toHostConnectionError(err));
      } finally {
        setIsConnecting(false);
      }
    },
    [onConnected, queryClient],
  );

  const clearConnectError = useCallback(() => setConnectError(undefined), []);

  const scanNetwork = useCallback(async (): Promise<void> => {
    setScanStatus('scanning');
    try {
      await scanNetworkBoards();
      await queryClient.invalidateQueries({ queryKey: ['boards'] });
      setScanStatus('done');
    } catch (err) {
      console.error('Failed to search the network', err);
      setScanStatus('error');
    }
  }, [queryClient]);

  const stopNetworkScan = useCallback(async (): Promise<void> => {
    try {
      await apiStopNetworkScan();
    } catch (err) {
      console.error('Failed to stop the network search', err);
    }
  }, []);

  return {
    recentHosts,
    connectToHost,
    isConnecting,
    connectError,
    clearConnectError,
    scanNetwork,
    stopNetworkScan,
    scanStatus,
  };
};
