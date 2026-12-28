import {
  AppYamlProblem,
  checkAppYaml,
} from '@cloud-editor-mono/domain/src/services/services-by-app/app-lab';
import {
  dismissSnackbar,
  snackbar,
  useI18n,
} from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';

import { BoardScopedQuery } from '../../../../../boardScopedQuery';
import { holdBoardFile, saveBoardFile } from '../../../../../store/boardFiles';
import { messages } from './messages';

const NOTICE_ID = 'app-yaml-problem';

const messageOf = ({
  kind,
  line,
}: AppYamlProblem): typeof messages[keyof typeof messages] => {
  if (kind === 'name') return messages.appYamlName;
  if (kind === 'port') return messages.appYamlPort;
  return line ? messages.appYamlLine : messages.appYamlSyntax;
};

/**
 * Saves the app.yaml of an open app. The board drops an app with a broken one from its list, so a text with a mistake
 * stays here, unsaved, until it is right.
 */
export const useSaveAppYaml = (
  appId?: string,
): ((path: string, text: string) => Promise<void>) => {
  const queryClient = useQueryClient();
  const { formatMessage } = useI18n();

  return useCallback(
    async (path, text) => {
      const problem = await checkAppYaml(text);
      if (problem) {
        holdBoardFile(path, text);
        snackbar({
          message: formatMessage(messageOf(problem), { line: problem.line }),
          variant: 'warning',
          opts: { id: NOTICE_ID, duration: Infinity },
        });
        throw new Error(`app.yaml has a problem: ${problem.kind}`);
      }
      holdBoardFile(path, undefined);
      dismissSnackbar(NOTICE_ID);
      await saveBoardFile(path, text);
      // The name, the ports and the bricks on the screen come from this file.
      [BoardScopedQuery.LIST_MY_APPS, BoardScopedQuery.APP_BRICKS].forEach(
        (query) =>
          void queryClient.invalidateQueries({ queryKey: [query, appId] }),
      );
    },
    [appId, formatMessage, queryClient],
  );
};
