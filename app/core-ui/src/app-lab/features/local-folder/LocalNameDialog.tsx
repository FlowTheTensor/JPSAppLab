import {
  Button,
  ButtonVariant,
  useI18n,
} from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { AppLabDialog } from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import {
  Input,
  InputStyle,
} from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { useState } from 'react';

import styles from './local-folder.module.scss';
import { errorCode } from './localFolder.store';
import { localFolderMessages as messages } from './messages';
import { useLocalError } from './useLocalError';

interface LocalNameDialogProps {
  title: string;
  hint?: string;
  initialName?: string;
  onSubmit: (name: string) => Promise<void>;
  onClose: () => void;
}

/** Asks for the name of a new or renamed file or folder. Stays open while the name is not possible. */
const LocalNameDialog: React.FC<LocalNameDialogProps> = ({
  title,
  hint,
  initialName = '',
  onSubmit,
  onClose,
}: LocalNameDialogProps) => {
  const { formatMessage } = useI18n();
  const formatError = useLocalError();
  const [name, setName] = useState(initialName);
  const [error, setError] = useState<string>();
  const [isBusy, setIsBusy] = useState(false);

  const submit = async (): Promise<void> => {
    const trimmed = name.trim();
    if (!trimmed || isBusy) return;
    if (trimmed.includes('/')) {
      setError(formatError('ERR_LOCAL_NAME'));
      return;
    }
    setIsBusy(true);
    try {
      await onSubmit(trimmed);
      onClose();
    } catch (err) {
      setError(formatError(errorCode(err)));
      setIsBusy(false);
    }
  };

  return (
    <AppLabDialog
      open
      onOpenChange={onClose}
      title={title}
      onSubmit={submit}
      classes={{ body: styles['dialog-body'] }}
      footer={
        <>
          <Button variant={ButtonVariant.Secondary} onClick={onClose}>
            {formatMessage(messages.cancel)}
          </Button>
          <Button type="submit" disabled={!name.trim()} loading={isBusy}>
            {formatMessage(messages.ok)}
          </Button>
        </>
      }
    >
      {hint && <span>{hint}</span>}
      <Input
        inputStyle={InputStyle.AppLab}
        label={formatMessage(messages.name)}
        aria-label={formatMessage(messages.name)}
        placeholder=""
        value={name}
        onChange={(value: string): void => {
          setName(value);
          setError(undefined);
        }}
        autoFocus
        autoComplete="off"
        spellCheck={false}
        blurOnEnter={false}
        onEnter={(): void => void submit()}
      />
      {error && (
        <span role="alert" className={styles['error']}>
          {error}
        </span>
      )}
    </AppLabDialog>
  );
};

export default LocalNameDialog;
