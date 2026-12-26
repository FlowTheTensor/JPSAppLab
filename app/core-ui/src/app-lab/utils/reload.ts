import { reloadApp } from '@cloud-editor-mono/domain/src/services/services-by-app/app-lab';

import { keepLocalFolderForReload } from '../features/local-folder/localFolder.store';

/** Reloads the app without losing edits in the local folder. */
export const reloadAppKeepingLocalFolder = async (): Promise<void> => {
  try {
    await keepLocalFolderForReload();
  } catch (err) {
    console.error('Failed to keep the local folder', err);
  }
  reloadApp();
};
