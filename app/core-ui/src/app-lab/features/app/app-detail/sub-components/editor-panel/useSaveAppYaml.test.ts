import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook } from '@testing-library/react';
import { createElement, ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { isUnsent, peekBoardFile } from '../../../../../store/boardFiles';
import { useSaveAppYaml } from './useSaveAppYaml';

const h = vi.hoisted(() => ({
  problem: null as { kind: string; line: number } | null,
  saveAppFile: vi.fn(async () => undefined),
  snackbar: vi.fn(),
  dismissSnackbar: vi.fn(),
}));

vi.mock(
  '@cloud-editor-mono/domain/src/services/services-by-app/app-lab',
  () => ({
    checkAppYaml: async (): Promise<unknown> => h.problem,
    saveAppFile: h.saveAppFile,
  }),
);
vi.mock(
  '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab',
  () => ({
    snackbar: h.snackbar,
    dismissSnackbar: h.dismissSnackbar,
    useI18n: (): unknown => ({
      formatMessage: ({ id }: { id: string }, values: unknown): string =>
        `${id} ${JSON.stringify(values)}`,
    }),
  }),
);

const PATH = '/apps/spiel/app.yaml';

describe('useSaveAppYaml', () => {
  beforeEach(() => vi.clearAllMocks());

  it('keeps a text with a mistake here until it is right', async () => {
    const client = new QueryClient();
    const invalidate = vi.spyOn(client, 'invalidateQueries');
    const { result } = renderHook(() => useSaveAppYaml('app-1'), {
      wrapper: ({ children }: { children: ReactNode }) =>
        createElement(QueryClientProvider, { client }, children),
    });

    h.problem = { kind: 'syntax', line: 3 };
    await expect(result.current(PATH, 'ports: [80')).rejects.toThrow();
    expect(h.saveAppFile).not.toHaveBeenCalled();
    expect(h.snackbar.mock.calls[0][0].message).toBe(
      'jps.appYaml.line {"line":3}',
    );
    expect(isUnsent(PATH)).toBe(true);
    expect(peekBoardFile(PATH)).toBe('ports: [80');

    h.problem = null;
    await result.current(PATH, 'ports: [80]');
    expect(h.saveAppFile).toHaveBeenCalledWith(PATH, 'ports: [80]');
    expect(h.dismissSnackbar).toHaveBeenCalled();
    expect(isUnsent(PATH)).toBe(false);
    expect(peekBoardFile(PATH)).toBe('ports: [80]');
    expect(invalidate).toHaveBeenCalledTimes(2);
  });
});
