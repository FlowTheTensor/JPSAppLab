import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const m = vi.hoisted(() => ({
  calls: [] as string[],
  flushed: true,
  upload: vi.fn(),
  navigate: vi.fn(),
}));

vi.mock('@tanstack/react-router', () => ({ useNavigate: () => m.navigate }));
vi.mock(
  '@cloud-editor-mono/domain/src/services/services-by-app/app-lab',
  () => ({
    uploadLocalFolder: m.upload,
    waitForSavedFiles: async () => m.calls.push('board saved'),
  }),
);
vi.mock('./localFolder.store', () => ({
  errorCode: (): string => 'ERR_LOCAL_FAILED',
  flushLocalFiles: async (): Promise<boolean> => {
    m.calls.push('local saved');
    return m.flushed;
  },
  useLocalFolderStore: { getState: () => ({ root: '/apps/blink' }) },
}));

import { useRunRequestStore } from '../../store/runRequest';
import { useWorkspaceViewStore } from '../../store/workspaceView';
import { useBoardUpload } from './useBoardUpload';

const DONE = {
  appId: 'id',
  folder: 'blink',
  conflicts: [],
  written: 2,
  deleted: 1,
};

const renderUpload = (): { current: ReturnType<typeof useBoardUpload> } =>
  renderHook(() => useBoardUpload(), {
    wrapper: ({ children }) => (
      <QueryClientProvider client={new QueryClient()}>
        {children}
      </QueryClientProvider>
    ),
  }).result;

describe('useBoardUpload', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    m.calls.length = 0;
    m.flushed = true;
    m.upload.mockImplementation(async () => {
      m.calls.push('upload');
      return DONE;
    });
    useRunRequestStore.setState({ appId: undefined });
    useWorkspaceViewStore.setState({ view: 'local' });
  });

  it('saves both sides before it uploads, and stays here without a start', async () => {
    const upload = renderUpload();
    await act(() => upload.current.upload(false));
    expect(m.calls).toEqual(['local saved', 'board saved', 'upload']);
    expect(upload.current.changed).toBe(3);
    expect(m.navigate).not.toHaveBeenCalled();
  });

  it('opens the app on the board and asks its screen to start it', async () => {
    const upload = renderUpload();
    await act(() => upload.current.upload(true));
    expect(useRunRequestStore.getState().appId).toBe('id');
    expect(useWorkspaceViewStore.getState().view).toBe('board');
    expect(m.navigate).toHaveBeenCalledWith({
      to: '/my-apps/$appId',
      params: { appId: 'id' },
    });
  });

  it('asks before changes on the board are lost, and does not start the app', async () => {
    m.upload.mockResolvedValueOnce({ ...DONE, conflicts: ['app.yaml'] });
    const upload = renderUpload();
    await act(() => upload.current.upload(true));
    expect(upload.current.asking?.result.conflicts).toEqual(['app.yaml']);
    expect(useRunRequestStore.getState().appId).toBeUndefined();

    await act(() => upload.current.upload(true, true));
    expect(m.upload).toHaveBeenLastCalledWith('/apps/blink', true);
    expect(upload.current.asking).toBeUndefined();
    expect(useRunRequestStore.getState().appId).toBe('id');
  });

  it('does not upload while an edit cannot be saved', async () => {
    m.flushed = false;
    const upload = renderUpload();
    await act(() => upload.current.upload(true));
    expect(upload.current.error).toBe('unsaved');
    expect(m.upload).not.toHaveBeenCalled();
  });
});
