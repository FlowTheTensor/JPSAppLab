import { defineMessages } from 'react-intl';

export const mainMessages = defineMessages({
  factoryImage: {
    id: 'jps.main.factoryImage',
    defaultMessage:
      'This board still has its first factory software and cannot be set up with it. For teachers: turn on the search for updates in the settings and connect the board again.',
    description:
      'Shown instead of the update dialog for boards with the first image',
  },
  storageUnavailable: {
    id: 'main.storageUnavailable',
    defaultMessage:
      'App Lab cannot use its saved state. Your last board, last app and open tabs may not be restored, and changes to them may not be kept.',
    description:
      'Warning shown when App Lab cannot open or write its local storage',
  },
});
