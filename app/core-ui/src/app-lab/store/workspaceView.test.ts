import { beforeEach, describe, expect, it } from 'vitest';

import { useWorkspaceViewStore } from './workspaceView';

const store = (): ReturnType<typeof useWorkspaceViewStore.getState> =>
  useWorkspaceViewStore.getState();

describe('workspaceView', () => {
  beforeEach(() => {
    useWorkspaceViewStore.setState({
      view: 'direct',
      viewBehindSettings: 'direct',
    });
  });

  it('goes back to where the settings were opened', () => {
    store().setView('local');
    store().toggleSettings();
    expect(store().view).toBe('settings');
    store().setView('settings');
    store().toggleSettings();
    expect(store().view).toBe('local');
  });

  it('shows a board that is connected, but not over a local folder', () => {
    store().followBoard(true);
    expect(store().view).toBe('board');
    store().setView('local');
    store().followBoard(true);
    expect(store().view).toBe('local');
  });

  it('keeps the settings open when the board changes', () => {
    store().toggleSettings();
    store().followBoard(true);
    expect(store().view).toBe('settings');
    store().toggleSettings();
    expect(store().view).toBe('board');

    store().toggleSettings();
    store().followBoard(false);
    store().toggleSettings();
    expect(store().view).toBe('direct');
  });
});
