import { useLayoutEffect } from 'react';

import styles from './app-lab-theme-provider.module.scss';
import { applyThemeToDocument, useThemeStore } from './theme';

interface AppLabThemeProviderProps {
  children?: React.ReactNode;
}

/**
 * App Lab's own theme provider. It does not depend on the Cloud Editor's theme
 * provider (or any private UI dependency). It applies the dark or light design
 * tokens via the `data-art-theme` attribute, which the design-token sheets key
 * off, so every token resolves to the value of the chosen theme.
 */
const AppLabThemeProvider: React.FC<AppLabThemeProviderProps> = ({
  children,
}: AppLabThemeProviderProps) => {
  const theme = useThemeStore((state) => state.theme);

  // Before paint, so a switch never shows one frame of mixed colours.
  useLayoutEffect(() => applyThemeToDocument(theme), [theme]);

  return (
    <div className={styles.themeContainer} data-art-theme={theme}>
      {children}
    </div>
  );
};

export default AppLabThemeProvider;
