import {
  LocalFolderErrorCode,
  uploadLocalFolder,
  UploadResult,
  waitForSavedFiles,
} from '@cloud-editor-mono/domain/src/services/services-by-app/app-lab';
import { useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { useState } from 'react';

import { BoardScopedQuery } from '../../boardScopedQuery';
import { useRunRequestStore } from '../../store/runRequest';
import { useWorkspaceViewStore } from '../../store/workspaceView';
import {
  errorCode,
  flushLocalFiles,
  useLocalFolderStore,
} from './localFolder.store';

const SAVE_TIMEOUT_MS = 5000;

interface UploadState {
  isUploading?: boolean;
  error?: LocalFolderErrorCode | 'unsaved';
  // The upload that waits for the user's answer.
  asking?: { result: UploadResult; run: boolean };
  // How many files the last upload changed.
  changed?: number;
  // How long it took, saving included.
  seconds?: number;
}

interface BoardUpload extends UploadState {
  upload: (run: boolean, force?: boolean) => Promise<void>;
  reset: () => void;
}

/** Copies the open folder to the connected board, and starts it there on request. */
export const useBoardUpload = (): BoardUpload => {
  const [state, setState] = useState<UploadState>({});
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const showOnBoard = async (appId: string): Promise<void> => {
    // The screen of the app must not start with what it knew before the upload.
    await Promise.all(
      [BoardScopedQuery.LIST_MY_APPS, BoardScopedQuery.APP_BRICKS].map(
        (query) => queryClient.resetQueries({ queryKey: [query, appId] }),
      ),
    );
    useRunRequestStore.getState().setAppId(appId);
    // Still on this page? The upload may have taken a while.
    if (useWorkspaceViewStore.getState().view === 'local') {
      useWorkspaceViewStore.getState().setView('board');
    }
    await navigate({ to: '/my-apps/$appId', params: { appId } });
  };

  const upload = async (run: boolean, force = false): Promise<void> => {
    const { root } = useLocalFolderStore.getState();
    if (!root || state.isUploading) return;
    setState({ isUploading: true });
    const startedAt = performance.now();
    try {
      if (!(await flushLocalFiles())) {
        setState({ error: 'unsaved' });
        return;
      }
      // An edit in the board's editor that is saved later would undo the upload.
      await waitForSavedFiles(SAVE_TIMEOUT_MS);
      const result = await uploadLocalFolder(root, force);
      if (result.conflicts.length > 0) {
        setState({ asking: { result, run } });
        return;
      }
      setState({
        changed: result.written + result.deleted,
        seconds: (performance.now() - startedAt) / 1000,
      });
      void queryClient.invalidateQueries({
        queryKey: [BoardScopedQuery.LIST_MY_APPS],
      });
      if (run) await showOnBoard(result.appId);
    } catch (err) {
      setState({ error: errorCode(err) });
    }
  };

  return { ...state, upload, reset: () => setState({}) };
};
