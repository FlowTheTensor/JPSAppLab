import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IntlProvider } from 'react-intl';
import { describe, expect, it, vi } from 'vitest';

import { HostConnection } from '../setup.type';
import ConnectByName from './ConnectByName';

const renderForm = (
  overrides: Partial<HostConnection> = {},
  networkBoardCount = 0,
): HostConnection => {
  const hostConnection: HostConnection = {
    recentHosts: [],
    connectToHost: vi.fn(),
    isConnecting: false,
    clearConnectError: vi.fn(),
    scanNetwork: vi.fn(),
    scanStatus: 'idle',
    ...overrides,
  };
  render(
    <IntlProvider locale="en">
      <ConnectByName
        hostConnection={hostConnection}
        networkBoardCount={networkBoardCount}
      />
    </IntlProvider>,
  );
  return hostConnection;
};

const [hostField, passwordField] = [
  (): HTMLElement => screen.getByLabelText('Name or IP address'),
  (): HTMLElement => screen.getByLabelText('Board password'),
];

describe('ConnectByName', () => {
  it('connects on Enter once name and password are there', async () => {
    const { connectToHost } = renderForm();

    await userEvent.type(hostField(), 'auq-01{Enter}');
    expect(connectToHost).not.toHaveBeenCalled();

    await userEvent.type(passwordField(), 'geheim{Enter}');
    expect(connectToHost).toHaveBeenCalledExactlyOnceWith('auq-01', 'geheim');
  });

  it('fills in the board used last and offers the others', async () => {
    const { connectToHost } = renderForm({
      recentHosts: ['auq-01.local', 'auq-02.local'],
    });
    expect(hostField()).toHaveValue('auq-01.local');

    await userEvent.click(screen.getByRole('button', { name: 'auq-02.local' }));
    expect(passwordField()).toHaveFocus();
    await userEvent.type(passwordField(), 'geheim');
    await userEvent.click(screen.getByRole('button', { name: 'Connect' }));

    expect(connectToHost).toHaveBeenCalledWith('auq-02.local', 'geheim');
  });

  it('lets the user empty the filled-in name', async () => {
    renderForm({ recentHosts: ['auq-01.local'] });
    await userEvent.clear(hostField());
    expect(hostField()).toHaveValue('');
  });

  it('shows the error', () => {
    renderForm({ connectError: 'wrong-password' });
    expect(screen.getByRole('alert')).toHaveTextContent(
      'The password is not correct.',
    );
  });

  it('searches the network on click', async () => {
    const { scanNetwork } = renderForm();
    expect(scanNetwork).not.toHaveBeenCalled();
    await userEvent.click(
      screen.getByRole('button', { name: 'Search the network for boards' }),
    );
    expect(scanNetwork).toHaveBeenCalledOnce();
  });

  it('says when the search found nothing', () => {
    renderForm({ scanStatus: 'done' });
    expect(screen.getByRole('status')).toHaveTextContent('No boards found');
  });
});
