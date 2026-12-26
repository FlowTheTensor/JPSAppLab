import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IntlProvider } from 'react-intl';
import { describe, expect, it, vi } from 'vitest';

import { Board, HostConnection } from '../setup.type';
import BoardTabs from './BoardTabs';

vi.mock('@lottiefiles/dotlottie-react', () => ({
  DotLottieReact: (): null => null,
  setWasmUrl: vi.fn(),
}));

const renderTabs = (
  scanStatus: HostConnection['scanStatus'],
): HostConnection => {
  const hostConnection = {
    scanStatus,
    scanNetwork: vi.fn(),
    stopNetworkScan: vi.fn(),
  } as unknown as HostConnection;
  render(
    <IntlProvider locale="en">
      <BoardTabs
        usbBoards={[{ name: 'usb-board' } as Board]}
        networkBoards={[{ name: 'net-board' } as Board]}
        renderBoardCard={(b): React.ReactElement => (
          <div key={b.name}>{b.name}</div>
        )}
        hostConnection={hostConnection}
      />
    </IntlProvider>,
  );
  return hostConnection;
};

const openNetworkTab = (): Promise<void> =>
  userEvent.click(screen.getByRole('tab', { name: 'Search the network' }));

describe('BoardTabs', () => {
  it('shows only the USB boards first', () => {
    renderTabs('idle');
    expect(
      screen.getByRole('tab', { name: 'Connected via USB' }),
    ).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('usb-board')).toBeInTheDocument();
    expect(screen.queryByText('net-board')).not.toBeInTheDocument();
  });

  it('starts the search in the network tab', async () => {
    const { scanNetwork } = renderTabs('idle');
    await openNetworkTab();
    expect(scanNetwork).not.toHaveBeenCalled();
    expect(screen.getByText('net-board')).toBeInTheDocument();
    expect(screen.queryByText('usb-board')).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Start search' }));
    expect(scanNetwork).toHaveBeenCalledOnce();
  });

  it('stops a running search', async () => {
    const { stopNetworkScan } = renderTabs('scanning');
    await openNetworkTab();
    await userEvent.click(screen.getByRole('button', { name: 'Stop search' }));
    expect(stopNetworkScan).toHaveBeenCalledOnce();
  });
});
