import { LocalFolderErrorCode } from '@cloud-editor-mono/domain/src/services/services-by-app/app-lab';
import { useI18n } from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { useCallback } from 'react';

import { localFolderMessages as messages } from './messages';

const ERRORS = {
  ERR_LOCAL_NOT_OPENED: messages.errorNotOpened,
  ERR_LOCAL_NOT_TEXT: messages.errorNotText,
  ERR_LOCAL_TOO_LARGE: messages.errorTooLarge,
  ERR_LOCAL_CHANGED: messages.changed,
  ERR_LOCAL_EXISTS: messages.errorExists,
  ERR_LOCAL_NAME: messages.errorName,
  ERR_LOCAL_NO_ARCHIVE: messages.errorNoArchive,
  ERR_COPY_NOT_APP: messages.errorNotApp,
  ERR_COPY_APP_YAML: messages.errorAppYaml,
  ERR_COPY_TOO_LARGE: messages.errorCopyTooLarge,
  ERR_COPY_BOARD_FULL: messages.errorBoardFull,
  ERR_LOCAL_FAILED: messages.errorFailed,
  unsaved: messages.unsavedStay,
};

export const useLocalError = (): ((
  code: LocalFolderErrorCode | 'unsaved',
) => string) => {
  const { formatMessage } = useI18n();
  return useCallback(
    (code) => formatMessage(ERRORS[code], { chars: '/ \\ : * ? " < > |' }),
    [formatMessage],
  );
};
