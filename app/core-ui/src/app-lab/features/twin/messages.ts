import { defineMessages } from 'react-intl';

export const twinMessages = defineMessages({
  title: {
    id: 'jps.twin.title',
    defaultMessage: 'Digital twin of the UNO Q',
    description: 'Name of the simulated UNO Q for screen readers',
  },
  simulate: {
    id: 'jps.twin.simulate',
    defaultMessage: 'Simulate',
    description:
      'Button that runs the sketch of the open folder on a simulated board next to the editor',
  },
  close: {
    id: 'jps.twin.close',
    defaultMessage: 'Close the simulation',
    description: 'Button that hides the simulated board',
  },
  hint: {
    id: 'jps.twin.hint',
    defaultMessage:
      'No board at hand? Run the sketch in the simulation. Python does not run there.',
    description: 'Text above the button that starts the simulation',
  },
  noPython: {
    id: 'jps.twin.noPython',
    defaultMessage: 'The simulation only runs the sketch, not Python.',
    description: 'Text above the button that closes the simulation',
  },
  noSketch: {
    id: 'jps.twin.noSketch',
    defaultMessage:
      'This folder has no sketch (.ino) that could be simulated. The simulation cannot run Python.',
    description: 'Shown when the simulation is started without a sketch',
  },
  brokenCircuit: {
    id: 'jps.twin.brokenCircuit',
    defaultMessage:
      '{file} cannot be read. The circuit is not saved until you repair or delete the file.',
    description:
      'Shown above the simulation when the file with the circuit has a mistake',
  },
  failed: {
    id: 'jps.twin.failed',
    defaultMessage: 'The digital twin could not be loaded.',
    description:
      'Shown instead of the simulated board when its page is missing',
  },
  resize: {
    id: 'jps.twin.resize',
    defaultMessage: 'Drag to change the width of the simulation',
    description: 'Tooltip of the bar between the editor and the simulation',
  },
});
