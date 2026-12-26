import { defineMessages } from 'react-intl';

export const localFolderMessages = defineMessages({
  title: {
    id: 'jps.localFolder.title',
    defaultMessage: 'Work without a board',
    description: 'Title of the page for local folders',
  },
  intro: {
    id: 'jps.localFolder.intro',
    defaultMessage:
      'Open a folder on this computer and edit its files. No board is needed.',
    description: 'Text below the title of the page for local folders',
  },
  open: {
    id: 'jps.localFolder.open',
    defaultMessage: 'Open folder',
    description: 'Button that opens the system dialog to pick a folder',
  },
  openOther: {
    id: 'jps.localFolder.openOther',
    defaultMessage: 'Open another folder',
    description: 'Button that opens the system dialog to pick another folder',
  },
  recent: {
    id: 'jps.localFolder.recent',
    defaultMessage: 'Opened recently',
    description: 'Heading above the folders opened before',
  },
  files: {
    id: 'jps.localFolder.files',
    defaultMessage: 'Files in the folder',
    description: 'Name of the list of files',
  },
  newFile: {
    id: 'jps.localFolder.newFile',
    defaultMessage: 'New file',
    description: 'Button and dialog title for a new file',
  },
  newFolder: {
    id: 'jps.localFolder.newFolder',
    defaultMessage: 'New folder',
    description: 'Button and dialog title for a new folder',
  },
  rename: {
    id: 'jps.localFolder.rename',
    defaultMessage: 'Rename',
    description: 'Button and dialog title for renaming a file or folder',
  },
  delete: {
    id: 'jps.localFolder.delete',
    defaultMessage: 'Delete',
    description: 'Button that deletes a file or folder',
  },
  name: {
    id: 'jps.localFolder.name',
    defaultMessage: 'Name',
    description: 'Label of the field for the name of a file or folder',
  },
  where: {
    id: 'jps.localFolder.where',
    defaultMessage: 'In the folder: {folder}',
    description: 'Says in which folder a new file is created',
  },
  cancel: {
    id: 'jps.localFolder.cancel',
    defaultMessage: 'Cancel',
    description: 'Button that closes a dialog without doing anything',
  },
  ok: {
    id: 'jps.localFolder.ok',
    defaultMessage: 'OK',
    description: 'Button that confirms a dialog',
  },
  pickFile: {
    id: 'jps.localFolder.pickFile',
    defaultMessage: 'Pick a file on the left to edit it.',
    description: 'Shown while no file is open',
  },
  emptyFolder: {
    id: 'jps.localFolder.emptyFolder',
    defaultMessage: 'This folder is empty.',
    description: 'Shown when the opened folder has no files',
  },
  saved: {
    id: 'jps.localFolder.saved',
    defaultMessage: 'Saved',
    description: 'Status of a file whose content is saved',
  },
  saving: {
    id: 'jps.localFolder.saving',
    defaultMessage: 'Saving\u2026',
    description: 'Status of a file that is being saved',
  },
  notSaved: {
    id: 'jps.localFolder.notSaved',
    defaultMessage: 'Not saved',
    description: 'Status of a file that could not be saved',
  },
  changed: {
    id: 'jps.localFolder.changed',
    defaultMessage:
      'The file was changed or deleted outside the app. Which version do you want to keep?',
    description:
      'Shown when a file on the disk differs from what the user started from',
  },
  keepMine: {
    id: 'jps.localFolder.keepMine',
    defaultMessage: 'Keep mine',
    description: 'Button that saves the version in the editor',
  },
  useOther: {
    id: 'jps.localFolder.useOther',
    defaultMessage: 'Use the one from the disk',
    description:
      'Button that loads the version on the disk and drops the edits',
  },
  unsavedStay: {
    id: 'jps.localFolder.unsavedStay',
    defaultMessage:
      'Some files are not saved. Save them before you open another folder.',
    description:
      'Shown when the user wants to open another folder while files are not saved',
  },
  errorNotOpened: {
    id: 'jps.localFolder.errorNotOpened',
    defaultMessage:
      'This folder cannot be opened. Pick it again with \u201cOpen folder\u201d.',
    description: 'Shown when a folder or file may not be read',
  },
  errorNotText: {
    id: 'jps.localFolder.errorNotText',
    defaultMessage: 'This is not a text file, so it cannot be edited here.',
    description: 'Shown for an image or another binary file',
  },
  errorTooLarge: {
    id: 'jps.localFolder.errorTooLarge',
    defaultMessage: 'This file is too large to be edited here.',
    description: 'Shown for a file above the size limit',
  },
  errorExists: {
    id: 'jps.localFolder.errorExists',
    defaultMessage: 'This name is already taken.',
    description: 'Shown when a file or folder with the new name exists',
  },
  errorName: {
    id: 'jps.localFolder.errorName',
    defaultMessage:
      'This name is not possible. Do not use any of these characters: {chars}',
    description:
      'Shown when a name is empty or has a character that is not allowed',
  },
  errorFailed: {
    id: 'jps.localFolder.errorFailed',
    defaultMessage: 'That did not work.',
    description: 'Shown for any other error',
  },
});
