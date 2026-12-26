import { defineMessages } from 'react-intl';

export const boardConnectionMessages = defineMessages({
  lost: {
    id: 'jps.boardConnection.lost',
    defaultMessage:
      'Connection to {name} lost. Keep writing: your changes stay on this computer until the board is back.',
    description: 'Shown above the app while the board is lost',
  },
  wrongPassword: {
    id: 'jps.boardConnection.wrongPassword',
    defaultMessage:
      '{name} no longer accepts the password. Please connect again. Your changes stay on this computer.',
    description: 'Shown when reconnecting stopped because of the password',
  },
  otherBoard: {
    id: 'jps.boardConnection.otherBoard',
    defaultMessage:
      'Another board now answers instead of {name}. Please connect again. Your changes stay on this computer.',
    description:
      'Shown when reconnecting stopped because the address belongs to another board',
  },
  nextAttempt: {
    id: 'jps.boardConnection.nextAttempt',
    defaultMessage: 'Next attempt in {seconds} s',
    description: 'Time until the app tries to reconnect to the lost board',
  },
  connecting: {
    id: 'jps.boardConnection.connecting',
    defaultMessage: 'Connecting …',
    description: 'Shown while the app tries to reconnect to the lost board',
  },
  reconnect: {
    id: 'jps.boardConnection.reconnect',
    defaultMessage: 'Reconnect',
    description: 'Button that tries to reconnect to the lost board at once',
  },
  connectAgain: {
    id: 'jps.boardConnection.connectAgain',
    defaultMessage: 'Connect board',
    description: 'Button that leads to the form for connecting to a board',
  },
  back: {
    id: 'jps.boardConnection.back',
    defaultMessage: 'Connected to {name} again.',
    description: 'Shown when the lost board is connected again',
  },
  saved: {
    id: 'jps.boardConnection.saved',
    defaultMessage:
      '{count, plural, one {1 file} other {# files}} with changes from this computer saved on {name}.',
    description: 'Shown when kept changes were saved on the board later',
  },
  conflictTitle: {
    id: 'jps.boardConnection.conflictTitle',
    defaultMessage: 'Changed in both places',
    description:
      'Title of the question which version of a file to keep after the board was lost',
  },
  conflictChanged: {
    id: 'jps.boardConnection.conflictChanged',
    defaultMessage:
      'While the board was not connected, you changed “{path}”. The file on the board is different now, too. Which version do you want to keep?',
    description: 'The same file was changed in the app and on the board',
  },
  conflictMissing: {
    id: 'jps.boardConnection.conflictMissing',
    defaultMessage:
      'While the board was not connected, you changed “{path}”. The file no longer exists on the board. Do you want to save it there again?',
    description: 'A file changed in the app was deleted on the board',
  },
  keepMine: {
    id: 'jps.boardConnection.keepMine',
    defaultMessage: 'Keep my version',
    description: 'Button that saves the version of the app on the board',
  },
  keepBoard: {
    id: 'jps.boardConnection.keepBoard',
    defaultMessage: 'Use the version on the board',
    description: 'Button that gives up the changes made in the app',
  },
  discard: {
    id: 'jps.boardConnection.discard',
    defaultMessage: 'Discard my changes',
    description: 'Button that gives up the changes to a deleted file',
  },
  saveFailed: {
    id: 'jps.boardConnection.saveFailed',
    defaultMessage:
      'The file could not be saved on the board. Your version stays on this computer.',
    description: 'Shown when saving the version of the app failed',
  },
});
