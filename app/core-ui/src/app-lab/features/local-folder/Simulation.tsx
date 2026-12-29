import { useI18n } from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { useEffect, useRef, useState } from 'react';

import { twinMessages as messages } from '../twin/messages';
import Twin from '../twin/Twin';
import { CIRCUIT_FILE, formatCircuit, parseCircuit } from './circuit';
import styles from './local-folder.module.scss';
import { saveGeneratedFile, useLocalFolderStore } from './localFolder.store';
import { useLocalError } from './useLocalError';

const MIN_WIDTH = 320;

interface SimulationProps {
  sketchPath: string;
}

/** The lab next to the editor, with the sketch and the circuit of the open folder. */
const Simulation: React.FC<SimulationProps> = ({
  sketchPath,
}: SimulationProps) => {
  const { formatMessage } = useI18n();
  const formatError = useLocalError();
  const sketch = useLocalFolderStore((state) => state.files[sketchPath]?.text);
  const file = useLocalFolderStore((state) => state.files[CIRCUIT_FILE]);
  const parts = parseCircuit(file?.text);
  const isBroken = parts === undefined;

  // A circuit that did not come from the lab, e.g. after OneDrive brought another version, loads the lab again.
  // `sent` are those on their way from the lab to the file, the latest one last.
  const [round, setRound] = useState(0);
  const circuit = parts && JSON.stringify(parts);
  const sent = useRef([circuit]);
  useEffect(() => {
    if (!circuit) return;
    if (circuit !== sent.current[sent.current.length - 1]) {
      if (sent.current.includes(circuit)) return;
      setRound((n) => n + 1);
    }
    sent.current = [circuit];
  }, [circuit]);

  const panel = useRef<HTMLElement>(null);
  const [width, setWidth] = useState<number>();

  const onCircuit = (next: unknown[]): void => {
    const text = JSON.stringify(next);
    if (isBroken || text === sent.current[sent.current.length - 1]) return;
    sent.current.push(text);
    void saveGeneratedFile(CIRCUIT_FILE, formatCircuit(next));
  };

  return (
    <>
      <div
        className={styles['divider']}
        title={formatMessage(messages.resize)}
        onPointerDown={(e): void => {
          e.preventDefault();
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e): void => {
          if (!panel.current || !e.currentTarget.hasPointerCapture(e.pointerId))
            return;
          const { right } = panel.current.getBoundingClientRect();
          setWidth(Math.max(MIN_WIDTH, right - e.clientX));
        }}
        onDoubleClick={(): void => setWidth(undefined)}
      />
      <section
        ref={panel}
        className={styles['simulation']}
        style={width ? { flex: `0 1 ${width}px` } : undefined}
      >
        {isBroken && (
          <div role="alert" className={styles['notice']}>
            {formatMessage(messages.brokenCircuit, { file: CIRCUIT_FILE })}
          </div>
        )}
        {file?.error && !file.isSaving && (
          <div role="alert" className={styles['notice']}>
            {CIRCUIT_FILE}: {formatError(file.error)}
          </div>
        )}
        <Twin
          key={round}
          lab={{ sketch: sketch ?? '', parts: parts ?? [], onCircuit }}
        />
      </section>
    </>
  );
};

export default Simulation;
