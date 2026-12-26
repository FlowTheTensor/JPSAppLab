import { create } from 'zustand';

export type AppLabTheme = 'dark' | 'light';

const STORAGE_KEY = 'app-lab-theme';

// The theme shown until the user picks another one in Settings.
export const INITIAL_THEME: AppLabTheme = 'dark';

const loadTheme = (): AppLabTheme => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : INITIAL_THEME;
  } catch {
    return INITIAL_THEME;
  }
};

const saveTheme = (theme: AppLabTheme): void => {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Without storage the choice lasts until App Lab restarts.
  }
};

interface ThemeStore {
  theme: AppLabTheme;
  setTheme: (theme: AppLabTheme) => void;
}

export const useThemeStore = create<ThemeStore>((set) => ({
  theme: loadTheme(),
  setTheme: (theme): void => {
    saveTheme(theme);
    set({ theme });
  },
}));

// Portaled content (tooltips, menus, dialogs) renders outside the provider's
// wrapper, so the document root carries the theme as well.
export const applyThemeToDocument = (theme: AppLabTheme): void => {
  const root = document.documentElement;
  root.setAttribute('data-art-theme', theme);
  // The badge styles key their light colours off this class.
  root.classList.toggle('light-theme', theme === 'light');
  // index.html paints the page dark until the app has loaded.
  root.style.backgroundColor = 'var(--surface-bg-below-2, #090f11)';
};
