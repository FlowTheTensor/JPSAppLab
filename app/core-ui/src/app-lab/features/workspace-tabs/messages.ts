import { defineMessages } from 'react-intl';

export const workspaceTabsMessages = defineMessages({
  label: {
    id: 'jps.workspaceTabs.label',
    defaultMessage: 'Workspace',
    description: 'Name of the tabs at the top of the window',
  },
  local: {
    id: 'jps.workspaceTabs.local',
    defaultMessage: 'Local',
    description: 'Tab for folders on this computer',
  },
  direct: {
    id: 'jps.workspaceTabs.direct',
    defaultMessage: 'USB and direct connection',
    description: 'Tab for boards connected via USB or by name',
  },
  network: {
    id: 'jps.workspaceTabs.network',
    defaultMessage: 'Network discovery',
    description: 'Tab for the search for boards on the network',
  },
  twin: {
    id: 'jps.workspaceTabs.twin',
    defaultMessage: 'Digital twin',
    description: 'Link to a simulated UNO Q on a web page',
  },
  twinHint: {
    id: 'jps.workspaceTabs.twinHint',
    defaultMessage: 'Opens the digital twin of the UNO Q in the browser',
    description: 'Tooltip of the link to the simulated UNO Q',
  },
  board: {
    id: 'jps.workspaceTabs.board',
    defaultMessage: 'Connected: {name}',
    description: 'Tab that leads back to the connected board and its apps',
  },
  lostBoard: {
    id: 'jps.workspaceTabs.lostBoard',
    defaultMessage: 'Disconnected: {name}',
    description: 'Tab of a board whose connection was lost',
  },
  light: {
    id: 'jps.workspaceTabs.light',
    defaultMessage: 'Switch to the light theme',
    description: 'Button at the top while the window is dark',
  },
  dark: {
    id: 'jps.workspaceTabs.dark',
    defaultMessage: 'Switch to the dark theme',
    description: 'Button at the top while the window is light',
  },
  settings: {
    id: 'jps.workspaceTabs.settings',
    defaultMessage: 'Settings',
    description: 'Gear button at the top that opens the settings',
  },
  unsavedTitle: {
    id: 'jps.workspaceTabs.unsavedTitle',
    defaultMessage: 'Changes are not saved',
    description:
      'Title of the dialog shown before leaving a board while files are not saved on it',
  },
  unsavedText: {
    id: 'jps.workspaceTabs.unsavedText',
    defaultMessage:
      'Your last changes could not be saved on the connected board yet. If you switch now, they are lost.',
    description:
      'Text of the dialog shown before leaving a board while files are not saved on it',
  },
  unsavedStay: {
    id: 'jps.workspaceTabs.unsavedStay',
    defaultMessage: 'Stay',
    description: 'Button that keeps the current board',
  },
  unsavedSwitch: {
    id: 'jps.workspaceTabs.unsavedSwitch',
    defaultMessage: 'Switch anyway',
    description: 'Button that switches the board and loses the changes',
  },
});
