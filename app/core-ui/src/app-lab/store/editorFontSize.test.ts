import { fireEvent } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import {
  registerEditorFontSizeControls,
  useEditorFontSizeStore,
} from './editorFontSize';

const size = (): number => useEditorFontSizeStore.getState().fontSize;

describe('editorFontSize', () => {
  let unregister: () => void;
  let editor: HTMLElement;

  beforeEach(() => {
    useEditorFontSizeStore.setState({ fontSize: 12 });
    document.body.innerHTML = '<div data-code-editor></div><p></p>';
    editor = document.querySelector('[data-code-editor]') as HTMLElement;
    unregister = registerEditorFontSizeControls();
  });
  afterEach(() => unregister());

  it('follows the keys, stops at the ends and remembers the size', () => {
    fireEvent.keyDown(editor, { key: '+', ctrlKey: true });
    expect(size()).toBe(13);
    expect(localStorage.getItem('jps:editor-font-size')).toBe('13');
    for (let i = 0; i < 30; i++) {
      fireEvent.keyDown(editor, { key: '-', ctrlKey: true });
    }
    expect(size()).toBe(8);
    fireEvent.keyDown(editor, { key: '0', ctrlKey: true });
    expect(size()).toBe(12);
    fireEvent.keyDown(editor, { key: '+' });
    expect(size()).toBe(12);
  });

  it('leaves the keys alone while no editor is on screen', () => {
    editor.style.visibility = 'hidden';
    fireEvent.keyDown(document.body, { key: '+', ctrlKey: true });
    expect(size()).toBe(12);
  });

  it('follows the wheel over an editor only', () => {
    fireEvent.wheel(editor, { deltaY: -100, ctrlKey: true });
    expect(size()).toBe(13);
    fireEvent.wheel(editor, { deltaY: 30, ctrlKey: true });
    expect(size()).toBe(13);
    fireEvent.wheel(editor, { deltaY: 30, ctrlKey: true });
    expect(size()).toBe(12);
    fireEvent.wheel(editor, { deltaY: -100 });
    fireEvent.wheel(document.querySelector('p') as Element, {
      deltaY: -100,
      ctrlKey: true,
    });
    expect(size()).toBe(12);
  });
});
