import {
  Button,
  ButtonAppearance,
  ButtonVariant,
  useI18n,
} from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { AppLabDialog } from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';

import { useLeaveBoardStore } from '../../store/leaveBoard';
import { workspaceTabsMessages as messages } from './messages';

const LeaveBoardDialog: React.FC = () => {
  const { formatMessage } = useI18n();
  const { pending, setPending } = useLeaveBoardStore();
  const close = (): void => setPending(undefined);

  return (
    <AppLabDialog
      open={!!pending}
      onOpenChange={close}
      title={formatMessage(messages.unsavedTitle)}
      footer={
        <>
          <Button
            variant={ButtonVariant.Secondary}
            appearance={ButtonAppearance.Destructive}
            onClick={(): void => {
              close();
              pending?.();
            }}
          >
            {formatMessage(messages.unsavedSwitch)}
          </Button>
          <Button autoFocus onClick={close}>
            {formatMessage(messages.unsavedStay)}
          </Button>
        </>
      }
    >
      {formatMessage(messages.unsavedText)}
    </AppLabDialog>
  );
};

export default LeaveBoardDialog;
