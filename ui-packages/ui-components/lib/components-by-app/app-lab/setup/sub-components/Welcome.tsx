import { Usb, Wifi } from '@cloud-editor-mono/images/assets/icons';
import { jpsSchoolLogo } from '@cloud-editor-mono/images/assets/images';
import { noBoard } from '@cloud-editor-mono/images/assets/lotties';
import { DotLottieReact, setWasmUrl } from '@lottiefiles/dotlottie-react';
import wasmUrl from '@lottiefiles/dotlottie-web/dotlottie-player.wasm?url';
import {
  ReactElement,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import {
  LinuxCredentialsDialog,
  LinuxCredentialsDialogLogic,
} from '../../../../dialogs';
import { useI18n } from '../../../../i18n/useI18n';
import { Large } from '../../../../typography';
import { welcomeMessages } from '../messages';
import {
  Board,
  BoardChooserView,
  BoardSerialTrackerLogic,
  HostConnection,
} from '../setup.type';
import BoardCard from './BoardCard';
import BoardIcon from './BoardIcon';
import { NetworkBoards, UsbBoards } from './BoardLists';
import ConnectByName from './ConnectByName';
import styles from './welcome.module.scss';

// The player fetches its renderer from a CDN by default, which an offline
// desktop App Lab cannot reach.
//
// The root pins @lottiefiles/dotlottie-web to the exact version
// @lottiefiles/dotlottie-react depends on, so both resolve to one copy. Bumping
// either alone installs two, and this line then hands the new player the old
// renderer. Neither tsc nor the suite sees that; it fails at runtime with
// "[dotlottie-web] Initialization failed".
setWasmUrl(wasmUrl);

interface WelcomeProps {
  view: BoardChooserView;
  isLoading: boolean;
  boards: Board[];
  boardSerialTracker: BoardSerialTrackerLogic;
  onSelectBoard: (board: Board) => void;
  isSelectingBoard?: boolean;
  isAutoSelectingBoard?: boolean;
  showBoardConnPswPrompt: boolean;
  onConnPswCancel: () => void;
  onConnPswSubmit: (password: string) => Promise<void>;
  hostConnection?: HostConnection;
  isBoardConnectingOrChecking: boolean;
  connToBoardError?: string;
  selectedBoard?: Board;
  selectingBoard?: Board;
  boardSelectionStatus?:
    | 'selection-started'
    | 'conn-started'
    | 'conn-error'
    | 'conn-and-selection-done';
  setupCompleted?: boolean;
}

type GroupedBoards = {
  newBoards: Board[];
  usbBoards: Board[];
  networkBoards: Board[];
};

const Welcome: React.FC<WelcomeProps> = (props: WelcomeProps) => {
  const {
    view,
    boards,
    onSelectBoard,
    isLoading,
    showBoardConnPswPrompt,
    onConnPswCancel,
    onConnPswSubmit,
    hostConnection,
    isBoardConnectingOrChecking,
    connToBoardError,
    selectedBoard,
    selectingBoard,
    setupCompleted,
    isAutoSelectingBoard,
    boardSelectionStatus,
    boardSerialTracker,
  } = props;

  const { formatMessage } = useI18n();
  const [newBoardSerials, setNewBoardSerials] = useState<Set<string>>(
    new Set(),
  );
  const [lastConnections, setLastConnections] = useState<Map<string, string>>(
    new Map(),
  );
  const {
    isBoardNew,
    markBoardAsUsed,
    getLastConnection,
    updateLastConnection,
  } = boardSerialTracker();

  const passwordRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (showBoardConnPswPrompt) {
      setTimeout(() => passwordRef?.current?.focus(), 10);
    }
  }, [showBoardConnPswPrompt]);

  // Check which boards are new
  useEffect(() => {
    const checkNewBoards = async (): Promise<void> => {
      if (!boards.length) return;

      const newBoardsSet = new Set<string>();

      for (const board of boards) {
        if (board.serial && (await isBoardNew(board.serial))) {
          const lastConn = await getLastConnection(board.serial);
          if (!lastConn) {
            newBoardsSet.add(board.serial);
          }
        }
      }

      setNewBoardSerials(newBoardsSet);
    };

    checkNewBoards().catch(console.error);
  }, [boards, isBoardNew, getLastConnection]);

  // Mark board as used when setup is completed
  useEffect(() => {
    const markBoardAsUsedOnSetupComplete = async (): Promise<void> => {
      if (setupCompleted && selectedBoard?.serial) {
        // Don't update if board is still loading
        const isBoardLoading =
          selectingBoard?.serial === selectedBoard.serial &&
          (boardSelectionStatus === 'selection-started' ||
            boardSelectionStatus === 'conn-started' ||
            boardSelectionStatus === 'conn-and-selection-done' ||
            selectedBoard.checkingStatus);

        if (!isBoardLoading) {
          await markBoardAsUsed(selectedBoard.serial);
          await updateLastConnection(selectedBoard.serial);
          setNewBoardSerials((prev) => {
            const newSet = new Set(prev);
            newSet.delete(selectedBoard.serial);
            return newSet;
          });
        }
      }
    };

    markBoardAsUsedOnSetupComplete().catch(console.error);
  }, [
    setupCompleted,
    selectedBoard,
    markBoardAsUsed,
    updateLastConnection,
    selectingBoard,
    boardSelectionStatus,
  ]);

  // Load last connections when boards change
  useEffect(() => {
    const loadLastConnections = async (): Promise<void> => {
      if (!boards.length) return;

      const connectionsMap = new Map<string, string>();

      for (const board of boards) {
        if (board.serial) {
          const lastConnection = await getLastConnection(board.serial);
          if (lastConnection) {
            connectionsMap.set(board.serial, lastConnection);
          }
        }
      }

      setLastConnections(connectionsMap);
    };

    loadLastConnections().catch(console.error);
  }, [boards, getLastConnection]);

  const sortBoards = useCallback(
    (boardList: Board[]): Board[] => {
      return [...boardList].sort((a, b) => {
        const aConn = lastConnections.get(a.serial);
        const bConn = lastConnections.get(b.serial);

        if (aConn && bConn) {
          return new Date(bConn).getTime() - new Date(aConn).getTime();
        }
        if (aConn && !bConn) return -1;
        if (!aConn && bConn) return 1;

        return a.name.localeCompare(b.name);
      });
    },
    [lastConnections],
  );

  const groupedBoards: GroupedBoards = useMemo(() => {
    const newBoards: Board[] = [];
    const usbBoards: Board[] = [];
    const networkBoards: Board[] = [];

    for (const board of boards) {
      if (newBoardSerials.has(board.serial)) {
        // New Network boards go to networkBoards (will be sorted to bottom)
        if (board.connectionType === 'Network') {
          networkBoards.push(board);
        } else {
          // New USB/Local boards stay in newBoards
          newBoards.push(board);
        }
      } else if (
        board.connectionType === 'USB' ||
        board.connectionType === 'Local'
      ) {
        usbBoards.push(board);
      } else if (board.connectionType === 'Network') {
        networkBoards.push(board);
      }
    }

    return {
      newBoards: sortBoards(newBoards),
      usbBoards: sortBoards(usbBoards),
      networkBoards: sortBoards(networkBoards),
    };
  }, [boards, newBoardSerials, sortBoards]);

  const closePasswordPrompt = useCallback((): void => {
    onConnPswCancel();
  }, [onConnPswCancel]);

  const linuxCredentialsDialog: LinuxCredentialsDialogLogic = () => ({
    open: showBoardConnPswPrompt,
    onOpenChange: (isOpen: boolean): void => {
      if (!isOpen) closePasswordPrompt();
    },
    onSubmit: onConnPswSubmit,
    onCancel: closePasswordPrompt,
    isLoading: isBoardConnectingOrChecking,
    error: connToBoardError,
  });

  const handleSelectBoard = useCallback(
    (board: Board) => {
      onSelectBoard(board);
    },
    [onSelectBoard],
  );

  const renderBoardCard = (board: Board): ReactElement => {
    const isLoading =
      selectingBoard?.serial === board.serial &&
      (boardSelectionStatus === 'selection-started' ||
        boardSelectionStatus === 'conn-started' ||
        boardSelectionStatus === 'conn-and-selection-done' ||
        board.checkingStatus);
    return (
      <BoardCard
        key={board.serial}
        isNew={newBoardSerials.has(board.serial)}
        title={board.name}
        chip={board.connectionType}
        onClick={(): void => handleSelectBoard(board)}
        ChipIcon={board.connectionType === 'Network' ? <Wifi /> : <Usb />}
        Icon={<BoardIcon board={board} />}
        description={board.type}
        lastConnection={lastConnections.get(board.serial)}
        disabled={board.checkingStatus}
        isLoading={isLoading}
        variant="multi"
      />
    );
  };

  return (
    <>
      {/* While a board's apps are open, the footer bar shows this dialog. */}
      {!setupCompleted && (
        <LinuxCredentialsDialog logic={linuxCredentialsDialog} />
      )}

      {!isAutoSelectingBoard && (
        <div className={styles['welcome-container']}>
          <div className={styles['welcome-header']}>
            {jpsSchoolLogo}
            <Large bold className={styles['welcome-title']}>
              {formatMessage(welcomeMessages.title)}
            </Large>
          </div>

          {!isLoading && view === 'direct' && (
            <>
              {hostConnection && (
                <ConnectByName
                  hostConnection={hostConnection}
                  disabled={isBoardConnectingOrChecking}
                />
              )}
              <UsbBoards
                boards={[
                  ...groupedBoards.newBoards,
                  ...groupedBoards.usbBoards,
                ]}
                renderBoardCard={renderBoardCard}
                emptyPicture={
                  <DotLottieReact
                    data={noBoard}
                    autoplay
                    loop
                    className={styles['empty-lottie']}
                  />
                }
              />
            </>
          )}

          {!isLoading && view === 'network' && hostConnection && (
            <NetworkBoards
              boards={groupedBoards.networkBoards}
              renderBoardCard={renderBoardCard}
              hostConnection={hostConnection}
              disabled={isBoardConnectingOrChecking}
            />
          )}
        </div>
      )}
    </>
  );
};

export default Welcome;
