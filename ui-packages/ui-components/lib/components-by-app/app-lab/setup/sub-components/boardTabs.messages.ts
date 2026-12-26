import { defineMessages } from 'react-intl';

export const boardTabsMessages = defineMessages({
  tabs: {
    id: 'jps.boardTabs.tabs',
    defaultMessage: 'Boards',
    description: 'Name of the tabs with the boards on the start page',
  },
  usbTab: {
    id: 'jps.boardTabs.usbTab',
    defaultMessage: 'Connected via USB',
    description: 'Tab and heading for the boards connected via USB',
  },
  usbEmpty: {
    id: 'jps.boardTabs.usbEmpty',
    defaultMessage: 'No board is connected. Connect one with the USB cable.',
    description: 'Shown when no board is connected via USB',
  },
  networkTab: {
    id: 'jps.boardTabs.networkTab',
    defaultMessage: 'Search the network',
    description: 'Tab for the search on the network',
  },
  networkBoards: {
    id: 'jps.boardTabs.networkBoards',
    defaultMessage: 'Boards found on the network',
    description: 'Heading above the boards found on the network',
  },
  networkEmpty: {
    id: 'jps.boardTabs.networkEmpty',
    defaultMessage: 'No boards yet.',
    description: 'Shown below the heading when the search has found no boards',
  },
  scanStart: {
    id: 'jps.boardTabs.scanStart',
    defaultMessage: 'Start search',
    description: 'Button that starts the search on the network',
  },
  scanStop: {
    id: 'jps.boardTabs.scanStop',
    defaultMessage: 'Stop search',
    description: 'Button that stops the search on the network',
  },
  scanIdle: {
    id: 'jps.boardTabs.scanIdle',
    defaultMessage: 'The network is searched only when you start the search.',
    description: 'Shown before the first search',
  },
  scanning: {
    id: 'jps.boardTabs.scanning',
    defaultMessage: 'Searching… The search stops by itself after one minute.',
    description: 'Shown while the network is searched',
  },
  scanDone: {
    id: 'jps.boardTabs.scanDone',
    defaultMessage: 'The search has ended.',
    description: 'Shown after the search',
  },
  scanError: {
    id: 'jps.boardTabs.scanError',
    defaultMessage: 'The search did not work. Try again.',
    description: 'Shown when the search failed',
  },
});
