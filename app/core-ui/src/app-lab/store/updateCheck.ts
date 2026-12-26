import { create } from 'zustand';

const STORAGE_KEY = 'jps:check-updates';

const load = (): boolean => {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
};

interface UpdateCheckStore {
  /** Look for updates of the board without being asked. Off at first: a lesson must not wait for updates. */
  isAutomatic: boolean;
  setAutomatic: (isAutomatic: boolean) => void;
}

export const useUpdateCheckStore = create<UpdateCheckStore>((set) => ({
  isAutomatic: load(),
  setAutomatic: (isAutomatic): void => {
    try {
      localStorage.setItem(STORAGE_KEY, String(isAutomatic));
    } catch {
      // Without storage the choice lasts until App Lab restarts.
    }
    set({ isAutomatic });
  },
}));
