import { ReactElement, ReactNode, useState } from 'react';
import { Item, Key } from 'react-stately';

import { Tabs } from '../../../../essential/tab-list/Tabs';
import { useI18n } from '../../../../i18n/useI18n';
import { Small, XSmall } from '../../../../typography';
import { Button, ButtonSize, ButtonVariant } from '../../essential/button';
import { Board, HostConnection } from '../setup.type';
import styles from './board-tabs.module.scss';
import { boardTabsMessages as messages } from './boardTabs.messages';

interface BoardTabsProps {
  usbBoards: Board[];
  networkBoards: Board[];
  usbEmptyPicture?: ReactNode;
  renderBoardCard: (board: Board) => ReactElement;
  hostConnection?: HostConnection;
  // Another board is being connected or checked.
  disabled?: boolean;
}

const BoardTabs: React.FC<BoardTabsProps> = ({
  usbBoards,
  networkBoards,
  usbEmptyPicture,
  renderBoardCard,
  hostConnection,
  disabled = false,
}: BoardTabsProps) => {
  const { formatMessage } = useI18n();
  const [selectedTab, setSelectedTab] = useState<Key>('usb');

  const usbPanel = (
    <div className={styles['panel']}>
      {usbBoards.length > 0 ? (
        usbBoards.map(renderBoardCard)
      ) : (
        <div className={styles['empty']}>
          <Small>{formatMessage(messages.usbEmpty)}</Small>
          {usbEmptyPicture}
        </div>
      )}
    </div>
  );

  const scanStatus = hostConnection?.scanStatus ?? 'idle';
  const isScanning = scanStatus === 'scanning';
  const scanHint = {
    idle: messages.scanIdle,
    scanning: messages.scanning,
    done: messages.scanDone,
    error: messages.scanError,
  }[scanStatus];

  const networkPanel = (
    <div className={styles['panel']}>
      <div className={styles['scan']}>
        <Button
          type="button"
          size={ButtonSize.Small}
          variant={isScanning ? ButtonVariant.Primary : ButtonVariant.Secondary}
          onClick={(): void => {
            void (isScanning
              ? hostConnection?.stopNetworkScan()
              : hostConnection?.scanNetwork());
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
      {networkBoards.length > 0 ? (
        networkBoards.map(renderBoardCard)
      ) : (
        <XSmall>{formatMessage(messages.networkEmpty)}</XSmall>
      )}
    </div>
  );

  return (
    <Tabs
      aria-label={formatMessage(messages.tabs)}
      selectedKey={selectedTab}
      onSelectionChange={setSelectedTab}
      classes={{
        tabs: styles['tabs'],
        tabList: styles['tab-list'],
        tab: styles['tab'],
        tabText: styles['tab-text'],
        tabSelected: styles['tab-selected'],
        tabPanel: styles['tab-panel'],
      }}
    >
      <Item key="usb" title={formatMessage(messages.usbTab)}>
        {usbPanel}
      </Item>
      <Item key="network" title={formatMessage(messages.networkTab)}>
        {networkPanel}
      </Item>
    </Tabs>
  );
};

export default BoardTabs;
