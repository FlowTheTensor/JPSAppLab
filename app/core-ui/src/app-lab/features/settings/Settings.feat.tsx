import {
  AppLabSettings,
  PageLayout,
  TopBar,
} from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { useNavigate } from '@tanstack/react-router';
import { lazy, Suspense, useCallback } from 'react';

import { useIsBoard } from '../../hooks/useIsBoard';
import { useWorkspaceViewStore } from '../../store/workspaceView';
import JpsNotes from './JpsNotes';
import LanguageSettings from './LanguageSettings';
import { createUseSettingsLogic } from './settings.logic';
import styles from './settings.module.scss';
import ThemeSettings from './ThemeSettings';
import UpdateSettings from './UpdateSettings';

const AgentSettings = lazy(() =>
  import('@cloud-editor-mono/ai-assistant/panel').then((module) => ({
    default: module.AgentSettings,
  })),
);

interface SettingsContentProps {
  /** Without a board only the settings of the app itself are shown. */
  hasBoard?: boolean;
}

export const SettingsContent: React.FC<SettingsContentProps> = ({
  hasBoard = true,
}: SettingsContentProps) => {
  const settingsLogic = useCallback(() => createUseSettingsLogic()(), []);
  const navigate = useNavigate();
  const { data: isBoard } = useIsBoard();
  const openAgentMode = useCallback((): void => {
    if (!isBoard) useWorkspaceViewStore.getState().setView('board');
    void navigate({ to: '/ai-assistant' });
  }, [isBoard, navigate]);

  return (
    <div className={styles['content']}>
      <LanguageSettings />
      <ThemeSettings />
      <UpdateSettings />
      <AppLabSettings
        settingsLogic={settingsLogic}
        hasBoard={hasBoard}
        agentSection={
          <Suspense fallback={null}>
            <AgentSettings onStartBuilding={openAgentMode} />
          </Suspense>
        }
      />
      <JpsNotes />
    </div>
  );
};

const Settings: React.FC = () => (
  <PageLayout header={<TopBar pathItems={['settings']} />}>
    <SettingsContent />
  </PageLayout>
);
export default Settings;
