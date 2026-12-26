import { defineMessages } from 'react-intl';

import { HostConnectionError } from '../setup.type';

export const connectByNameMessages = defineMessages({
  title: {
    id: 'jps.connectByName.title',
    defaultMessage: 'Connect by name',
    description: 'Title of the form that connects to a board by its name',
  },
  hostLabel: {
    id: 'jps.connectByName.hostLabel',
    defaultMessage: 'Name or IP address',
    description: 'Label of the field for the board name',
  },
  hostPlaceholder: {
    id: 'jps.connectByName.hostPlaceholder',
    defaultMessage: 'for example auq-01.local',
    description: 'Placeholder of the field for the board name',
  },
  passwordLabel: {
    id: 'jps.connectByName.passwordLabel',
    defaultMessage: 'Board password',
    description: 'Label of the field for the password of the board',
  },
  connect: {
    id: 'jps.connectByName.connect',
    defaultMessage: 'Connect',
    description: 'Button that connects to the board with the entered name',
  },
  recent: {
    id: 'jps.connectByName.recent',
    defaultMessage: 'Last used:',
    description: 'Text before the names of the boards used last',
  },
  scan: {
    id: 'jps.connectByName.scan',
    defaultMessage: 'Search the network for boards',
    description: 'Button that searches the network for boards once',
  },
  scanning: {
    id: 'jps.connectByName.scanning',
    defaultMessage: 'Searching…',
    description: 'Shown while the network is searched for boards',
  },
  scanEmpty: {
    id: 'jps.connectByName.scanEmpty',
    defaultMessage: 'No boards found on the network.',
    description: 'Shown when the search on the network found no boards',
  },
  scanError: {
    id: 'jps.connectByName.scanError',
    defaultMessage: 'The search did not work. Try again.',
    description: 'Shown when the search on the network failed',
  },
});

export const connectErrorMessages = defineMessages<HostConnectionError>({
  'invalid-name': {
    id: 'jps.connectByName.error.invalidName',
    defaultMessage:
      'This is not a valid name. Use letters, digits and hyphens, for example auq-01.local.',
    description: 'Error for a board name with characters that are not allowed',
  },
  'not-found': {
    id: 'jps.connectByName.error.notFound',
    defaultMessage:
      'No board with this name was found. Check the name, and that the board is on and in the same Wi-Fi.',
    description: 'Error when the board name cannot be resolved',
  },
  unreachable: {
    id: 'jps.connectByName.error.unreachable',
    defaultMessage:
      'The board does not answer. Check that it has started completely and that network mode is on.',
    description: 'Error when the board does not accept the connection',
  },
  'wrong-password': {
    id: 'jps.connectByName.error.wrongPassword',
    defaultMessage: 'The password is not correct.',
    description: 'Error when the board rejects the password',
  },
  timeout: {
    id: 'jps.connectByName.error.timeout',
    defaultMessage: 'Connecting takes too long. Try again.',
    description: 'Error when the connection takes too long',
  },
  'not-a-board': {
    id: 'jps.connectByName.error.notABoard',
    defaultMessage: 'There is a device with this name, but it is not a UNO Q.',
    description: 'Error when the device is not a supported board',
  },
  failed: {
    id: 'jps.connectByName.error.failed',
    defaultMessage: 'Connecting did not work. Try again.',
    description: 'Error when connecting failed for another reason',
  },
});
