import { fireEvent, render, screen } from '@testing-library/react';
import { IntlProvider } from 'react-intl';
import { beforeEach, describe, expect, it } from 'vitest';

import { useBoardLifecycleStore } from '../../store/boardLifecycle';
import { useWorkspaceViewStore } from '../../store/workspaceView';
import WorkspaceTabs from './WorkspaceTabs';

const names = (): (string | null)[] =>
  screen.getAllByRole('button').map((tab) => tab.textContent);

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

  it('shows three tabs without a board and switches between them', () => {
    renderTabs();
    expect(names()).toHaveLength(3);
    fireEvent.click(screen.getAllByRole('button')[0]);
    expect(useWorkspaceViewStore.getState().view).toBe('local');
    fireEvent.click(screen.getAllByRole('button')[2]);
    expect(useWorkspaceViewStore.getState().view).toBe('network');
  });

  it('leads back to the connected board', () => {
    useBoardLifecycleStore.setState({
      selectedConnectedBoard: { name: 'auq-01' } as never,
    });
    renderTabs();
    expect(names()[3]).toContain('auq-01');
    fireEvent.click(screen.getAllByRole('button')[3]);
    expect(useWorkspaceViewStore.getState().view).toBe('board');
  });
});
