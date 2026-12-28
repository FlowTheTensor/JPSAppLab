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
    defaultMessage: 'Another app or folder',
    description: 'Button that leads back to the page for opening a folder',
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
  newApp: {
    id: 'jps.localFolder.newApp',
    defaultMessage: 'New app',
    description: 'Button and dialog title for a new app on this computer',
  },
  newAppHint: {
    id: 'jps.localFolder.newAppHint',
    defaultMessage: 'Next, choose where the app is saved.',
    description: 'Text in the dialog that asks for the name of a new app',
  },
  openArchive: {
    id: 'jps.localFolder.openArchive',
    defaultMessage: 'Open an .ard file',
    description:
      'Button and title of the system dialog for opening an app that is packed in a file',
  },
  unpacked: {
    id: 'jps.localFolder.unpacked',
    defaultMessage: 'Unpacked to {folder}',
    description: 'Shown after an app was unpacked from a file',
  },
  unpackedNoModels: {
    id: 'jps.localFolder.unpackedNoModels',
    defaultMessage:
      'Unpacked without the AI models. If the app needs them, import the file on the board under “Apps”.',
    description:
      'Shown after an app was unpacked from a file that also has AI models',
  },
  errorNoArchive: {
    id: 'jps.localFolder.errorNoArchive',
    defaultMessage:
      'This file does not contain an app, or it is damaged. Nothing was changed.',
    description: 'Shown when an .ard or .zip file cannot be unpacked',
  },
  chooseParent: {
    id: 'jps.localFolder.chooseParent',
    defaultMessage: 'Where should the app be saved?',
    description:
      'Title of the system dialog that picks the folder for a new app',
  },
  fromBoard: {
    id: 'jps.localFolder.fromBoard',
    defaultMessage: 'Get from board',
    description:
      'Button and dialog title for copying an app from the board to this computer',
  },
  fromBoardHint: {
    id: 'jps.localFolder.fromBoardHint',
    defaultMessage:
      'Choose an app on {board}. You get a copy on this computer. Data that the app has collected stays on the board.',
    description: 'Text in the dialog that lists the apps on the board',
  },
  fromBoardEmpty: {
    id: 'jps.localFolder.fromBoardEmpty',
    defaultMessage: 'There are no apps on this board yet.',
    description: 'Shown in the dialog when the board has no apps',
  },
  loading: {
    id: 'jps.localFolder.loading',
    defaultMessage: 'Loading …',
    description: 'Shown while the apps on the board are read',
  },
  uploadAndRun: {
    id: 'jps.localFolder.uploadAndRun',
    defaultMessage: 'Upload and run',
    description: 'Button that copies the app to the board and starts it',
  },
  upload: {
    id: 'jps.localFolder.upload',
    defaultMessage: 'Upload only',
    description: 'Button that copies the app to the board without starting it',
  },
  uploadTarget: {
    id: 'jps.localFolder.uploadTarget',
    defaultMessage: 'Board: {board}',
    description: 'Names the board that the upload goes to',
  },
  uploadBoardLost: {
    id: 'jps.localFolder.uploadBoardLost',
    defaultMessage:
      'The connection to the board is interrupted. The app is trying to reconnect.',
    description: 'Shown instead of an upload while the board is lost',
  },
  uploadNoBoard: {
    id: 'jps.localFolder.uploadNoBoard',
    defaultMessage: 'To upload the app, connect a board.',
    description:
      'Shown instead of the upload buttons when no board is connected',
  },
  connectBoard: {
    id: 'jps.localFolder.connectBoard',
    defaultMessage: 'Connect a board',
    description: 'Button that leads to the page for connecting a board',
  },
  uploading: {
    id: 'jps.localFolder.uploading',
    defaultMessage: 'Uploading …',
    description: 'Shown while the app is copied to the board',
  },
  uploaded: {
    id: 'jps.localFolder.uploaded',
    defaultMessage:
      '{count, plural, =0 {The board already has everything} one {1 file was transferred} other {# files were transferred}} ({seconds, number, ::.0} s).',
    description: 'Shown after an upload',
  },
  conflictTitle: {
    id: 'jps.localFolder.conflictTitle',
    defaultMessage: 'Changed on the board',
    description:
      'Title of the dialog before an upload replaces changes made on the board',
  },
  conflictText: {
    id: 'jps.localFolder.conflictText',
    defaultMessage:
      'On the board, these files in “{folder}” differ from your last upload. If you upload now, the changes made there are lost.',
    description: 'Text above the files that an upload would replace',
  },
  conflictMore: {
    id: 'jps.localFolder.conflictMore',
    defaultMessage: 'and {count} more',
    description: 'Ends a list that is too long to show',
  },
  conflictReplace: {
    id: 'jps.localFolder.conflictReplace',
    defaultMessage: 'Replace on the board',
    description: 'Button that uploads although changes on the board are lost',
  },
  errorNotApp: {
    id: 'jps.localFolder.errorNotApp',
    defaultMessage:
      'This folder is not an app: app.yaml or python/main.py is missing.',
    description:
      'Shown when a folder cannot be uploaded because it is not an app',
  },
  errorAppYaml: {
    id: 'jps.localFolder.errorAppYaml',
    defaultMessage:
      'Nothing was uploaded: app.yaml has a mistake. Check the ports, the Bricks and the indentation.',
    description:
      'Shown when a folder is not uploaded because the board would not accept its app.yaml',
  },
  errorCopyTooLarge: {
    id: 'jps.localFolder.errorCopyTooLarge',
    defaultMessage: 'The app is larger than 200 MB and cannot be transferred.',
    description: 'Shown when an app is too large to be copied',
  },
  errorBoardFull: {
    id: 'jps.localFolder.errorBoardFull',
    defaultMessage: 'The storage of the board is full.',
    description: 'Shown when an upload does not fit on the board',
  },
  errorUpload: {
    id: 'jps.localFolder.errorUpload',
    defaultMessage:
      'The transfer failed. Check the connection to the board and try again.',
    description: 'Shown when copying to or from the board failed',
  },
  errorUploadUnsaved: {
    id: 'jps.localFolder.errorUploadUnsaved',
    defaultMessage: 'Some files are not saved. Settle this before you upload.',
    description: 'Shown when an upload is refused because of unsaved files',
  },
});
