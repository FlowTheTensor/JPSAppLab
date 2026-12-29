import { create } from 'zustand';

/** What the window shows below the tabs. `board` is the connected board with its apps. */
export type WorkspaceView =
  | 'local'
  | 'direct'
  | 'network'
  | 'board'
  | 'twin'
  | 'settings';

// Kept while the app reloads itself, e.g. when a board is lost, but not for the next start.
const LOCAL_VIEW_KEY = 'jps:local-view';

interface WorkspaceViewStore {
  view: WorkspaceView;
  /** Where closing the settings leads. */
  viewBehindSettings: WorkspaceView;
  setView: (view: WorkspaceView) => void;
  toggleSettings: () => void;
  /** The connected board has changed: shows it, or leaves its view when it is gone. */
  followBoard: (isConnected: boolean) => void;
}

export const useWorkspaceViewStore = create<WorkspaceViewStore>((set, get) => ({
  view: sessionStorage.getItem(LOCAL_VIEW_KEY) ? 'local' : 'direct',
  viewBehindSettings: 'direct',
  setView: (view: WorkspaceView): void => {
    if (view === 'settings') {
      if (get().view !== view) set({ view, viewBehindSettings: get().view });
      return;
    }
    if (view === 'local') sessionStorage.setItem(LOCAL_VIEW_KEY, '1');
    else sessionStorage.removeItem(LOCAL_VIEW_KEY);
    set({ view });
  },
  toggleSettings: (): void => {
    const { view, viewBehindSettings, setView } = get();
    setView(view === 'settings' ? viewBehindSettings : 'settings');
  },
  followBoard: (isConnected: boolean): void => {
    const { view, viewBehindSettings, setView } = get();
    const isInSettings = view === 'settings';
    const current = isInSettings ? viewBehindSettings : view;
    // A board that has just been connected is what the user wants to see, unless they went on to a local folder or the twin.
    const next =
      isConnected && current !== 'local' && current !== 'twin'
        ? 'board'
        : !isConnected && current === 'board'
        ? 'direct'
        : current;
    if (next === current) return;
    if (isInSettings) set({ viewBehindSettings: next });
    else setView(next);
  },
}));
