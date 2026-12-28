import { defineMessages } from 'react-intl';

export const messages = defineMessages({
  readOnlyAttempt: {
    id: 'editor.read-only-attempt',
    defaultMessage: 'This file is view-only and can’t be edited.',
    description: 'Message shown when user tries to edit a read-only file',
  },
  appYamlLine: {
    id: 'jps.appYaml.line',
    defaultMessage:
      'app.yaml is not saved yet: something is wrong in line {line}.',
    description:
      'Shown while app.yaml has a mistake in its syntax; it is saved once it is right',
  },
  appYamlSyntax: {
    id: 'jps.appYaml.syntax',
    defaultMessage: 'app.yaml is not saved yet: it is not written correctly.',
    description:
      'Shown while app.yaml has a mistake whose line is not known; it is saved once it is right',
  },
  appYamlName: {
    id: 'jps.appYaml.name',
    defaultMessage: 'app.yaml is not saved yet: the app needs a name.',
    description: 'Shown while app.yaml has no name for the app',
  },
  appYamlPort: {
    id: 'jps.appYaml.port',
    defaultMessage:
      'app.yaml is not saved yet: a port must be between 1 and 65535.',
    description: 'Shown while app.yaml has a port number that cannot be',
  },
  noExtensionHint: {
    id: 'editor.no-extension-hint',
    defaultMessage:
      'Use a file extension like .py or .ino to enable syntax highlighting',
    description:
      'Message shown when a file with no extension is opened, so no language can be inferred for highlighting',
  },
});
