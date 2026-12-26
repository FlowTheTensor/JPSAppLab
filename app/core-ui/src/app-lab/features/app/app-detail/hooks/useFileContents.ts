import {
  CodeReloadCause,
  getCodeSubjects,
  getUnsavedFilesSubjectNext,
  isUnsavedFile,
  reloadCodeSubject,
  setCodeSubjects,
} from '@cloud-editor-mono/domain/src/services/services-by-app/app-lab';
import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useRef } from 'react';

import { resetModuleScopedState } from '../../../../../../lib/app-components/app-lab/utils';
import {
  hasDraft,
  onDraftSettled,
  readBoardFile,
} from '../../../../store/boardFiles';
import { isAbsoluteId, resolveAbsPath } from './filePaths';

export const GET_FILE_CONTENT_QUERY_KEY = 'get-file-content';

type UseFileContentsParams = {
  appPath?: string;
};

type UseFileContentsReturn = {
  fetchFile: (path: string, cause?: CodeReloadCause) => Promise<void>;
  refreshFileContents: (
    filePaths: string[],
    cause?: CodeReloadCause,
  ) => Promise<void>;
};

export function useFileContents({
  appPath,
}: UseFileContentsParams): UseFileContentsReturn {
  const queryClient = useQueryClient();

  useEffect(() => {
    return () => resetModuleScopedState();
  }, []);

  // Read at call time: an agent rename moves the open app, and a new fetchFile would make every selection effect reload its file.
  const appPathRef = useRef(appPath);
  appPathRef.current = appPath;
  const hasAppPath = !!appPath;

  const fetchFile = useCallback(
    async (id: string, cause: CodeReloadCause = 'refetch'): Promise<void> => {
      if (!id) return;
      const currentAppPath = hasAppPath ? appPathRef.current : undefined;
      if (!isAbsoluteId(id) && !currentAppPath) return;
      const absPath = resolveAbsPath(id, currentAppPath);
      // The buffer holds text the board does not have yet.
      if (hasDraft(absPath) && getCodeSubjects().has(id)) return;

      const content = await queryClient.fetchQuery({
        queryKey: [GET_FILE_CONTENT_QUERY_KEY, absPath],
        queryFn: () => readBoardFile(absPath),
        staleTime: 0,
        gcTime: 0,
      });

      // Already open → override its buffer in place (new instanceId) so the
      // editor reloads the doc without replacing the subject; otherwise create.
      if (getCodeSubjects().has(id)) {
        reloadCodeSubject(id, content, cause);
      } else {
        setCodeSubjects({ path: id, content });
      }
      getUnsavedFilesSubjectNext(id, hasDraft(absPath));
    },
    [hasAppPath, queryClient],
  );

  const refreshFileContents = useCallback(
    async (
      ids: string[],
      cause: CodeReloadCause = 'refetch',
    ): Promise<void> => {
      await Promise.all(
        ids.map((id) =>
          getCodeSubjects().has(id) ? fetchFile(id, cause) : undefined,
        ),
      );
    },
    [fetchFile],
  );

  // A file that could not be saved got to the board later, or the user chose the board's version.
  useEffect(
    () =>
      onDraftSettled(({ path, saved }) => {
        getCodeSubjects().forEach((subject$, id) => {
          if (resolveAbsPath(id, appPathRef.current) !== path) return;
          const isShown = subject$.getValue().value === saved;
          // Newer typing is saved on its own.
          if (saved !== undefined && !isShown && isUnsavedFile(id)) return;
          getUnsavedFilesSubjectNext(id, false);
          if (!isShown) {
            fetchFile(id, 'external-change').catch((err) =>
              console.error('Failed to reload the file', err),
            );
          }
        });
      }),
    [fetchFile],
  );

  return {
    fetchFile,
    refreshFileContents,
  };
}
