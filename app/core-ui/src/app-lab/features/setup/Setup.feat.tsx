import { AppLabSetup } from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { useCallback } from 'react';

import { UseBoards } from '../../hooks/useBoards';
import { useIsBoard } from '../../hooks/useIsBoard';
import { useReloadApp } from '../../hooks/useReloadApp';
import { useWorkspaceViewStore } from '../../store/workspaceView';
import { createUseSetupLogic } from './setup.logic';

interface SetupProps {
  boardsProps: ReturnType<UseBoards>;
}

const Setup: React.FC<SetupProps> = ({ boardsProps }: SetupProps) => {
  useReloadApp({
    boardsProps,
    showRoutes: false, // Setup non mostra routes
    apps: undefined,
    currentSection: undefined,
  });

  const setupLogic = useCallback(
    () => createUseSetupLogic(boardsProps)(),
    [boardsProps],
  );
  const { data: isBoard } = useIsBoard();
  const view = useWorkspaceViewStore((state) => state.view);
  return (
    <AppLabSetup
      setupLogic={setupLogic}
      // On the board itself there is nothing to choose.
      chooserView={
        !isBoard && (view === 'direct' || view === 'network') ? view : undefined
      }
      isBoardView={isBoard === true || view === 'board'}
    />
  );
};

export default Setup;
