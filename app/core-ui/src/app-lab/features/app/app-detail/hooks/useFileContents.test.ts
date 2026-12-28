import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook } from '@testing-library/react';
import { createElement, ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { useFileContents } from './useFileContents';

const h = vi.hoisted(() => ({
  getAppFileContent: vi.fn((path: string) => Promise.resolve(`of ${path}`)),
  subjects: new Map<string, { getValue: () => { value: string } }>(),
  reload: vi.fn(),
  known: new Map<string, string>(),
}));

vi.mock(
  '@cloud-editor-mono/domain/src/services/services-by-app/app-lab',
  (): Record<string, unknown> => ({
    getAppFileContent: h.getAppFileContent,
    getCodeSubjects: (): unknown => h.subjects,
    setCodeSubjects: ({ path, content }: { path: string; content: string }) =>
      h.subjects.set(path, { getValue: () => ({ value: content }) }),
    reloadCodeSubject: h.reload,
    getUnsavedFilesSubjectNext: vi.fn(),
  }),
);

vi.mock(
  '../../../../../../lib/app-components/app-lab/utils',
  (): Record<string, unknown> => ({ resetModuleScopedState: vi.fn() }),
);

vi.mock(
  '../../../../store/boardFiles',
  async (original): Promise<Record<string, unknown>> => ({
    ...(await original<Record<string, unknown>>()),
    peekBoardFile: (path: string): string | undefined => h.known.get(path),
  }),
);

// The selection effects fetch again whenever fetchFile changes, and a fetch replaces the buffer: an agent rename moves the path, not the files.
describe('useFileContents', () => {
  it('keeps fetchFile across an app path change, and reads from the new path', async () => {
    const client = new QueryClient();
    const { result, rerender } = renderHook(
      ({ appPath }) => useFileContents({ appPath }),
      {
        initialProps: { appPath: '/apps/blink' },
        wrapper: ({ children }: { children: ReactNode }) =>
          createElement(QueryClientProvider, { client }, children),
      },
    );
    const fetchFile = result.current.fetchFile;

    rerender({ appPath: '/apps/blink-fast' });
    await result.current.fetchFile('python/main.py');

    expect(result.current.fetchFile).toBe(fetchFile);
    expect(h.getAppFileContent).toHaveBeenCalledWith(
      '/apps/blink-fast/python/main.py',
    );
  });

  describe('a file known from the app read as a whole', () => {
    const PATH = '/apps/blink/a.py';
    let answer: (text: string) => void;
    const open = (): Promise<void>[] => {
      const client = new QueryClient();
      const { result } = renderHook(
        () => useFileContents({ appPath: '/apps/blink' }),
        {
          wrapper: ({ children }: { children: ReactNode }) =>
            createElement(QueryClientProvider, { client }, children),
        },
      );
      h.subjects.clear();
      h.reload.mockClear();
      h.known.set(PATH, 'known');
      h.getAppFileContent.mockImplementationOnce(
        () => new Promise((resolve) => (answer = resolve)),
      );
      // The click and the selection effect both ask.
      return [
        result.current.fetchFile('a.py'),
        result.current.fetchFile('a.py'),
      ];
    };
    const shown = (): string | undefined =>
      h.subjects.get('a.py')?.getValue().value;

    it('is shown before the board answers, and stays when it is the same', async () => {
      const done = open();
      expect(shown()).toBe('known');
      await vi.waitFor(() => expect(h.getAppFileContent).toHaveBeenCalled());
      answer('known');
      await Promise.all(done);
      expect(h.reload).not.toHaveBeenCalled();
    });

    it('is replaced when the board has something else', async () => {
      const done = open();
      answer('changed');
      await Promise.all(done);
      expect(h.reload).toHaveBeenCalledTimes(1);
      expect(h.reload).toHaveBeenCalledWith('a.py', 'changed', 'refetch');
    });

    it('keeps what was typed in the meantime', async () => {
      const done = open();
      h.subjects.set('a.py', { getValue: () => ({ value: 'typed' }) });
      answer('changed');
      await Promise.all(done);
      expect(h.reload).not.toHaveBeenCalled();
    });
  });
});
