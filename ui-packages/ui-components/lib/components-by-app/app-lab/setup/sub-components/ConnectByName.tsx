import { FormEvent, useEffect, useRef, useState } from 'react';

import { Input, InputStyle } from '../../../../essential/input';
import { useI18n } from '../../../../i18n/useI18n';
import { Small, XSmall } from '../../../../typography';
import { Button, ButtonSize, ButtonVariant } from '../../essential/button';
import { HostConnection } from '../setup.type';
import styles from './connect-by-name.module.scss';
import {
  connectByNameMessages as messages,
  connectErrorMessages,
} from './connectByName.messages';

interface ConnectByNameProps {
  hostConnection: HostConnection;
  networkBoardCount: number;
  // Another board is being connected or checked.
  disabled?: boolean;
}

const ConnectByName: React.FC<ConnectByNameProps> = ({
  hostConnection,
  networkBoardCount,
  disabled = false,
}: ConnectByNameProps) => {
  const {
    recentHosts,
    connectToHost,
    isConnecting,
    connectError,
    clearConnectError,
    scanNetwork,
    scanStatus,
  } = hostConnection;
  const { formatMessage } = useI18n();
  const [host, setHost] = useState<string>();
  const [password, setPassword] = useState('');
  const passwordRef = useRef<HTMLInputElement>(null);

  // The board used last is filled in until the user types.
  const shownHost = host ?? recentHosts?.[0] ?? '';
  const isBusy = isConnecting || disabled;
  const isScanning = scanStatus === 'scanning';

  useEffect(() => {
    if (connectError === 'wrong-password') passwordRef.current?.focus();
  }, [connectError]);

  const connect = (): void => {
    if (isBusy || !shownHost.trim()) return;
    if (!password) {
      passwordRef.current?.focus();
      return;
    }
    void connectToHost(shownHost, password);
  };

  const changeHost = (value: string): void => {
    setHost(value);
    if (connectError) clearConnectError();
  };

  return (
    <div className={styles['container']}>
      <Small bold>{formatMessage(messages.title)}</Small>
      <form
        className={styles['form']}
        onSubmit={(e: FormEvent): void => {
          e.preventDefault();
          connect();
        }}
      >
        <Input
          inputStyle={InputStyle.AppLab}
          className={styles['field']}
          label={formatMessage(messages.hostLabel)}
          aria-label={formatMessage(messages.hostLabel)}
          placeholder={formatMessage(messages.hostPlaceholder)}
          value={shownHost}
          onChange={changeHost}
          disabled={isBusy}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          blurOnEnter={false}
          onEnter={connect}
        />
        <Input
          inputStyle={InputStyle.AppLab}
          className={styles['field']}
          inputRef={passwordRef}
          label={formatMessage(messages.passwordLabel)}
          aria-label={formatMessage(messages.passwordLabel)}
          placeholder=""
          value={password}
          sensitive
          onChange={(value: string): void => {
            setPassword(value);
            if (connectError) clearConnectError();
          }}
          disabled={isBusy}
          blurOnEnter={false}
          onEnter={connect}
        />
        <Button
          type="submit"
          size={ButtonSize.Small}
          variant={ButtonVariant.Primary}
          loading={isConnecting}
          disabled={isBusy || !shownHost.trim() || !password}
        >
          {formatMessage(messages.connect)}
        </Button>
      </form>

      {connectError && (
        <div role="alert" className={styles['error']}>
          <XSmall>{formatMessage(connectErrorMessages[connectError])}</XSmall>
        </div>
      )}

      {recentHosts && recentHosts.length > 1 && (
        <div className={styles['recent']}>
          <XSmall>{formatMessage(messages.recent)}</XSmall>
          {recentHosts.map((name) => (
            <button
              key={name}
              type="button"
              className={styles['recent-host']}
              disabled={isBusy}
              onClick={(): void => {
                changeHost(name);
                passwordRef.current?.focus();
              }}
            >
              {name}
            </button>
          ))}
        </div>
      )}

      <div className={styles['scan']}>
        <Button
          type="button"
          size={ButtonSize.XSmall}
          variant={ButtonVariant.Secondary}
          onClick={(): void => void scanNetwork()}
          loading={isScanning}
          disabled={isScanning || isBusy}
        >
          {formatMessage(isScanning ? messages.scanning : messages.scan)}
        </Button>
        <span role="status">
          {scanStatus === 'done' && networkBoardCount === 0 && (
            <XSmall>{formatMessage(messages.scanEmpty)}</XSmall>
          )}
          {scanStatus === 'error' && (
            <XSmall>{formatMessage(messages.scanError)}</XSmall>
          )}
        </span>
      </div>
    </div>
  );
};

export default ConnectByName;
