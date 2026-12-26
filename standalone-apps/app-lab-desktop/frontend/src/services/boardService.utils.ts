import { HIDE_NETWORK_BOARD_SINCE } from '@cloud-editor-mono/core-ui/app-lab/constants';
import { get, set } from '@cloud-editor-mono/core-ui/app-lab/persistent-store';
import { Board } from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';

const IGNORE_NETWORK_BOARD_AFTER_USB_DISCOVER_MS = 70_000;

// Boards set up from one image can all report the same serial over mDNS. Their
// names differ, so such boards go by their address; otherwise only one of them
// would be listed.
export const separateSameSerials = (boards: Board[]): Board[] => {
  const namesBySerial = new Map<string, Set<string>>();
  for (const { connectionType, serial, name } of boards) {
    if (connectionType !== 'Network') continue;
    namesBySerial.set(
      serial,
      (namesBySerial.get(serial) ?? new Set()).add(name),
    );
  }
  return boards.map((board) =>
    board.connectionType === 'Network' &&
    (namesBySerial.get(board.serial)?.size ?? 0) > 1
      ? { ...board, serial: board.address }
      : board,
  );
};

export const filterBoards = async (boards: Board[]): Promise<Board[]> => {
  // deduplicate boards by serial number
  const deduplicated = Object.values(
    boards.reduce<Record<string, Board>>((acc, board) => {
      if (
        !acc[board.serial] ||
        // when board is available in both 'USB' and 'Network' mode, keep only 'USB'
        board.connectionType === 'USB' ||
        // when board is available in 'Network' mode and has both 'IPv4' and 'IPv6' addresses, keep only 'IPv4'
        (board.connectionType === 'Network' &&
          acc[board.serial].connectionType === 'Network' &&
          !board.address.includes(':'))
      ) {
        acc[board.serial] = board;
      }
      return acc;
    }, {}),
  );

  // store last-seen timestamp for each USB-connected board
  const usbConnectedBoards = boards.filter(
    (board) => board.connectionType === 'USB',
  );
  for (const board of usbConnectedBoards) {
    await set(`${HIDE_NETWORK_BOARD_SINCE}-${board.serial}`, Date.now());
  }

  // filter out Network-connected board when board has been USB-connected (by serial), or lost (by address), in the
  // last IGNORE_NETWORK_BOARD_AFTER_USB_DISCOVER_MS
  const filtered: Board[] = [];
  for (const board of deduplicated) {
    if (board.connectionType === 'Network') {
      const hiddenSince = await Promise.all([
        get(`${HIDE_NETWORK_BOARD_SINCE}-${board.serial}`),
        get(`${HIDE_NETWORK_BOARD_SINCE}-${board.address}`),
      ]);
      if (
        hiddenSince.every(
          (at) =>
            !at || Date.now() - at > IGNORE_NETWORK_BOARD_AFTER_USB_DISCOVER_MS,
        )
      ) {
        filtered.push(board);
      }
    } else {
      filtered.push(board);
    }
  }

  return filtered;
};
