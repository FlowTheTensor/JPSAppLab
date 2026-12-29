import { fireEvent, render, screen } from '@testing-library/react';
import { IntlProvider } from 'react-intl';
import { beforeEach, describe, expect, it } from 'vitest';

import { useThemeStore } from '../../providers/theme/theme';
import { useBoardLifecycleStore } from '../../store/boardLifecycle';
import { useWorkspaceViewStore } from '../../store/workspaceView';
import WorkspaceTabs from './WorkspaceTabs';

const names = (): (string | null)[] =>
  screen
    .getAllByRole('button')
    .map((tab) => tab.textContent)
    .filter(Boolean);

const renderTabs = (): void => {
  render(
    <IntlProvider locale="en" onError={(): void => undefined}>
      <WorkspaceTabs />
    </IntlProvider>,
  );
};

describe('WorkspaceTabs', () => {
  beforeEach(() => {
    useWorkspaceViewStore.setState({ view: 'direct' });
    useBoardLifecycleStore.setState({ selectedConnectedBoard: undefined });
  });

  it('shows the tabs without a board and switches between them', () => {
    renderTabs();
    expect(names()).toHaveLength(4);
    expect(screen.getByAltText('Jakob-Preh-Schule')).toBeTruthy();
    fireEvent.click(screen.getAllByRole('button')[0]);
    expect(useWorkspaceViewStore.getState().view).toBe('local');
    fireEvent.click(screen.getAllByRole('button')[2]);
    expect(useWorkspaceViewStore.getState().view).toBe('network');
  });

  it('opens the digital twin', () => {
    renderTabs();
    fireEvent.click(screen.getByRole('button', { name: 'Digital twin' }));
    expect(useWorkspaceViewStore.getState().view).toBe('twin');
  });

  it('switches the theme and opens the settings without a board', () => {
    useThemeStore.setState({ theme: 'dark' });
    renderTabs();
    fireEvent.click(screen.getByRole('button', { name: /light theme/ }));
    expect(useThemeStore.getState().theme).toBe('light');
    fireEvent.click(screen.getByRole('button', { name: /dark theme/ }));
    expect(useThemeStore.getState().theme).toBe('dark');

    const gear = screen.getByRole('button', { name: 'Settings' });
    fireEvent.click(gear);
    expect(useWorkspaceViewStore.getState().view).toBe('settings');
    fireEvent.click(gear);
    expect(useWorkspaceViewStore.getState().view).toBe('direct');
  });

  it('leads back to the connected board', () => {
    useBoardLifecycleStore.setState({
      selectedConnectedBoard: { name: 'auq-01' } as never,
    });
    renderTabs();
    expect(names()[4]).toContain('auq-01');
    fireEvent.click(screen.getAllByRole('button')[4]);
    expect(useWorkspaceViewStore.getState().view).toBe('board');
  });
});
