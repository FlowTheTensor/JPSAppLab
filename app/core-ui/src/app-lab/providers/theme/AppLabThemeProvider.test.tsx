import { act, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const setup = async (): Promise<typeof import('./theme')> => {
  vi.resetModules();
  const theme = await import('./theme');
  const { default: AppLabThemeProvider } = await import(
    './AppLabThemeProvider'
  );
  render(
    <AppLabThemeProvider>
      <p>content</p>
    </AppLabThemeProvider>,
  );
  return theme;
};

const shownThemes = (): (string | null | undefined)[] => [
  document.documentElement.getAttribute('data-art-theme'),
  screen.getByText('content').parentElement?.getAttribute('data-art-theme'),
];

describe('AppLabThemeProvider', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('starts in the dark theme', async () => {
    await setup();
    expect(shownThemes()).toEqual(['dark', 'dark']);
  });

  it('switches the page and stores the choice', async () => {
    const { useThemeStore } = await setup();
    act(() => useThemeStore.getState().setTheme('light'));
    expect(shownThemes()).toEqual(['light', 'light']);
    expect(document.documentElement).toHaveClass('light-theme');
    expect(localStorage.getItem('app-lab-theme')).toBe('light');
  });

  it('restores the stored theme', async () => {
    localStorage.setItem('app-lab-theme', 'light');
    await setup();
    expect(shownThemes()).toEqual(['light', 'light']);
  });

  it('ignores an unknown stored theme', async () => {
    localStorage.setItem('app-lab-theme', 'sepia');
    await setup();
    expect(shownThemes()).toEqual(['dark', 'dark']);
  });
});
