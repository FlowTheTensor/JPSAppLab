import { create } from 'zustand';

interface RunRequestStore {
  /** The app to start as soon as its screen has loaded it, after an upload. */
  appId?: string;
  setAppId: (appId?: string) => void;
}

export const useRunRequestStore = create<RunRequestStore>((set) => ({
  appId: undefined,
  setAppId: (appId): void => set({ appId }),
}));
