import { create } from 'zustand';

const STORAGE_KEY = 'jps:editor-font-size';
const SIZES = [8, 9, 10, 11, 12, 13, 14, 16, 18, 20, 22, 24, 28, 32, 36, 40];
const DEFAULT_SIZE = 12;
// One notch of a mouse wheel is 100 to 120; a touchpad sends many small steps.
const WHEEL_STEP = 60;

const load = (): number => {
  try {
    const stored = Number(localStorage.getItem(STORAGE_KEY));
    return SIZES.includes(stored) ? stored : DEFAULT_SIZE;
  } catch {
    return DEFAULT_SIZE;
  }
};

/** Shared by the editors for local folders and for the apps on the board. */
export const useEditorFontSizeStore = create<{ fontSize: number }>(() => ({
  fontSize: load(),
}));

const setFontSize = (fontSize: number): void => {
  try {
    localStorage.setItem(STORAGE_KEY, String(fontSize));
  } catch {
    // Without storage the size lasts until App Lab restarts.
  }
  useEditorFontSizeStore.setState({ fontSize });
};

const change = (steps: number): void => {
  const index = SIZES.indexOf(useEditorFontSizeStore.getState().fontSize);
  setFontSize(SIZES[Math.min(Math.max(index + steps, 0), SIZES.length - 1)]);
};

const EDITOR = '[data-code-editor]';

const isEditorOnScreen = (): boolean =>
  Array.from(document.querySelectorAll(EDITOR)).some(
    (editor) => getComputedStyle(editor).visibility !== 'hidden',
  );

/** Ctrl (Cmd on macOS) with +, -, 0 or the mouse wheel changes the font size of the editors. */
export const registerEditorFontSizeControls = (): (() => void) => {
  const onKeyDown = (e: KeyboardEvent): void => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey === e.metaKey) return;
    if (!isEditorOnScreen()) return;
    // The character, as + and - are on other keys on a German keyboard than on an English one.
    if (['+', '='].includes(e.key)) change(1);
    else if (['-', '_'].includes(e.key)) change(-1);
    else if (e.key === '0') setFontSize(DEFAULT_SIZE);
    else return;
    e.preventDefault();
  };

  let wheel = 0;
  const onWheel = (e: WheelEvent): void => {
    if (!e.ctrlKey || !(e.target as Element).closest?.(EDITOR)) return;
    // Otherwise the webview zooms the whole window.
    e.preventDefault();
    e.stopPropagation();
    if (Math.sign(e.deltaY) !== Math.sign(wheel)) wheel = 0;
    wheel += e.deltaY;
    if (Math.abs(wheel) < WHEEL_STEP) return;
    change(wheel < 0 ? 1 : -1);
    wheel = 0;
  };

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('wheel', onWheel, { capture: true, passive: false });
  return () => {
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('wheel', onWheel, { capture: true });
  };
};
