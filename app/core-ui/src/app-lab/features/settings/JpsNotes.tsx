import {
  SettingsSection,
  useI18n,
} from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { useContext } from 'react';
import { defineMessages } from 'react-intl';

import { UpdaterContext } from '../../providers/updater/updaterContext';
import { FEATURES, PATCH_NOTES } from './jpsNotes';
import styles from './settings.module.scss';

const messages = defineMessages({
  features: {
    id: 'jps.settings.features',
    defaultMessage: 'Features',
    description: 'Title of the list of what sets this app apart',
  },
  patchNotes: {
    id: 'jps.settings.patchNotes',
    defaultMessage: 'Patch notes',
    description: 'Title of the list of changes per version',
  },
});

/** What sets this app apart from the original, and what changed in each version. */
const JpsNotes: React.FC = () => {
  const { formatMessage } = useI18n();
  const { currentAppVersion } = useContext(UpdaterContext);

  return (
    <>
      <SettingsSection.Divider space={40} />
      <section lang="de">
        <SettingsSection.Title title={formatMessage(messages.features)} />
        <SettingsSection.Card>
          <ul className={styles['notes']}>
            {FEATURES.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </SettingsSection.Card>
      </section>
      <SettingsSection.Divider space={40} />
      <section lang="de" className={styles['patch-notes']}>
        <SettingsSection.Title title={formatMessage(messages.patchNotes)} />
        <SettingsSection.Card>
          {PATCH_NOTES.map(({ version = currentAppVersion, notes }) => (
            <div key={notes[0]}>
              <h4 className={styles['notes-version']}>{version}</h4>
              <ul className={styles['notes']}>
                {notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          ))}
        </SettingsSection.Card>
      </section>
    </>
  );
};

export default JpsNotes;
