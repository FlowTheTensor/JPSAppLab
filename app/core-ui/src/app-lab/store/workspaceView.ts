import { create } from 'zustand';

/** What the window shows below the tabs. `board` is the connected board with its apps. */
export type WorkspaceView = 'local' | 'direct' | 'network' | 'board';

// Kept while the app reloads itself, e.g. when a board is lost, but not for the next start.
const LOCAL_VIEW_KEY = 'jps:local-view';

interface WorkspaceViewStore {
  view: WorkspaceView;
  setView: (view: WorkspaceView) => void;
}

export const useWorkspaceViewStore = create<WorkspaceViewStore>((set) => ({
  view: sessionStorage.getItem(LOCAL_VIEW_KEY) ? 'local' : 'direct',
  setView: (view: WorkspaceView): void => {
    if (view === 'local') sessionStorage.setItem(LOCAL_VIEW_KEY, '1');
    else sessionStorage.removeItem(LOCAL_VIEW_KEY);
    set({ view });
  },
}));
