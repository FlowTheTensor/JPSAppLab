import { ReactElement, ReactNode } from 'react';

import { useI18n } from '../../../../i18n/useI18n';
import { Small, XSmall } from '../../../../typography';
import { Button, ButtonSize, ButtonVariant } from '../../essential/button';
import { Board, HostConnection } from '../setup.type';
import styles from './board-lists.module.scss';
import { boardListsMessages as messages } from './boardLists.messages';

interface BoardListProps {
  boards: Board[];
  renderBoardCard: (board: Board) => ReactElement;
}

export const UsbBoards: React.FC<
  BoardListProps & { emptyPicture?: ReactNode }
> = ({
  boards,
  renderBoardCard,
  emptyPicture,
}: BoardListProps & { emptyPicture?: ReactNode }) => {
  const { formatMessage } = useI18n();
  return (
    <div className={styles['list']}>
      <Small bold>{formatMessage(messages.usbBoards)}</Small>
      {boards.length > 0 ? (
        boards.map(renderBoardCard)
      ) : (
        <div className={styles['empty']}>
          <XSmall>{formatMessage(messages.usbEmpty)}</XSmall>
          {emptyPicture}
        </div>
      )}
    </div>
  );
};

interface NetworkBoardsProps extends BoardListProps {
  hostConnection: HostConnection;
  // A board is being connected or checked.
  disabled?: boolean;
}

export const NetworkBoards: React.FC<NetworkBoardsProps> = ({
  boards,
  renderBoardCard,
  hostConnection,
  disabled = false,
}: NetworkBoardsProps) => {
  const { formatMessage } = useI18n();
  const { scanStatus, scanNetwork, stopNetworkScan } = hostConnection;
  const isScanning = scanStatus === 'scanning';
  const scanHint = {
    idle: messages.scanIdle,
    scanning: messages.scanning,
    done: messages.scanDone,
    error: messages.scanError,
  }[scanStatus];

  return (
    <div className={styles['list']}>
      <div className={styles['scan']}>
        <Button
          type="button"
          size={ButtonSize.Small}
          variant={isScanning ? ButtonVariant.Secondary : ButtonVariant.Primary}
          onClick={(): void => {
            void (isScanning ? stopNetworkScan() : scanNetwork());
          }}
          disabled={!isScanning && disabled}
        >
          {formatMessage(isScanning ? messages.scanStop : messages.scanStart)}
        </Button>
        <span role="status">
          <XSmall>{formatMessage(scanHint)}</XSmall>
        </span>
      </div>
      <Small bold>{formatMessage(messages.networkBoards)}</Small>
      {boards.length > 0 ? (
        boards.map(renderBoardCard)
      ) : (
        <XSmall>{formatMessage(messages.networkEmpty)}</XSmall>
      )}
    </div>
  );
};
