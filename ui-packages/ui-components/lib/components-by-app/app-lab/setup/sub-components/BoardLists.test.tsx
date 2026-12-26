import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IntlProvider } from 'react-intl';
import { describe, expect, it, vi } from 'vitest';

import { Board, HostConnection } from '../setup.type';
import { NetworkBoards, UsbBoards } from './BoardLists';

const card = (b: Board): React.ReactElement => <div key={b.name}>{b.name}</div>;

const renderNetwork = (
  scanStatus: HostConnection['scanStatus'],
): HostConnection => {
  const hostConnection = {
    scanStatus,
    scanNetwork: vi.fn(),
    stopNetworkScan: vi.fn(),
  } as unknown as HostConnection;
  render(
    <IntlProvider locale="en">
      <NetworkBoards
        boards={[{ name: 'net-board' } as Board]}
        renderBoardCard={card}
        hostConnection={hostConnection}
      />
    </IntlProvider>,
  );
  return hostConnection;
};

describe('board lists', () => {
  it('says so when no board is connected via USB', () => {
    render(
      <IntlProvider locale="en">
        <UsbBoards boards={[]} renderBoardCard={card} />
      </IntlProvider>,
    );
    expect(screen.getByText('Connected via USB')).toBeInTheDocument();
    expect(screen.getByText(/No board is connected/)).toBeInTheDocument();
  });

  it('searches the network only on click', async () => {
    const { scanNetwork } = renderNetwork('idle');
    expect(screen.getByText('net-board')).toBeInTheDocument();
    expect(scanNetwork).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: 'Start search' }));
    expect(scanNetwork).toHaveBeenCalledOnce();
  });

  it('stops a running search', async () => {
    const { stopNetworkScan } = renderNetwork('scanning');
    await userEvent.click(screen.getByRole('button', { name: 'Stop search' }));
    expect(stopNetworkScan).toHaveBeenCalledOnce();
  });
});
