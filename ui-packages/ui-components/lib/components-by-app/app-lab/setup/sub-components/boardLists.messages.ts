import { defineMessages } from 'react-intl';

export const boardListsMessages = defineMessages({
  usbBoards: {
    id: 'jps.boardLists.usbBoards',
    defaultMessage: 'Connected via USB',
    description: 'Heading above the boards connected via USB',
  },
  usbEmpty: {
    id: 'jps.boardLists.usbEmpty',
    defaultMessage: 'No board is connected. Connect one with the USB cable.',
    description: 'Shown when no board is connected via USB',
  },
  networkBoards: {
    id: 'jps.boardLists.networkBoards',
    defaultMessage: 'Boards found on the network',
    description: 'Heading above the boards found on the network',
  },
  networkEmpty: {
    id: 'jps.boardLists.networkEmpty',
    defaultMessage: 'No boards yet.',
    description: 'Shown below the heading when the search has found no boards',
  },
  scanStart: {
    id: 'jps.boardLists.scanStart',
    defaultMessage: 'Start search',
    description: 'Button that starts the search on the network',
  },
  scanStop: {
    id: 'jps.boardLists.scanStop',
    defaultMessage: 'Stop search',
    description: 'Button that stops the search on the network',
  },
  scanIdle: {
    id: 'jps.boardLists.scanIdle',
    defaultMessage: 'The network is searched only when you start the search.',
    description: 'Shown before the first search',
  },
  scanning: {
    id: 'jps.boardLists.scanning',
    defaultMessage:
      'Searching\u2026 The search stops by itself after one minute.',
    description: 'Shown while the network is searched',
  },
  scanDone: {
    id: 'jps.boardLists.scanDone',
    defaultMessage: 'The search has ended.',
    description: 'Shown after the search',
  },
  scanError: {
    id: 'jps.boardLists.scanError',
    defaultMessage: 'The search did not work. Try again.',
    description: 'Shown when the search failed',
  },
});
