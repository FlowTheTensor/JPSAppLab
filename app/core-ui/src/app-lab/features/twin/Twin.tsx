import { openLinkExternal } from '@cloud-editor-mono/domain/src/services/services-by-app/app-lab';
import { useI18n } from '@cloud-editor-mono/ui-components/lib/components-by-app/app-lab';
import { useCallback, useEffect, useRef, useState } from 'react';

import { useThemeStore } from '../../providers/theme/theme';
import { twinMessages as messages } from './messages';
import styles from './twin.module.scss';

/** The name under which the lab keeps the circuit and the sketch. */
export const LAB_ENTRY = 'arduino-labor-unoq';
const STORAGE_KEY = 'jps:twin';
const MAX_CHARS = 1_000_000;

export type TwinEntries = Record<string, unknown>;

const loadEntries = (): TwinEntries => {
  try {
    const kept: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    return kept && typeof kept === 'object' ? (kept as TwinEntries) : {};
  } catch {
    return {};
  }
};

const keepEntry = (name: string, value: unknown): void => {
  try {
    const entries = JSON.stringify({ ...loadEntries(), [name]: value });
    if (entries.length <= MAX_CHARS) localStorage.setItem(STORAGE_KEY, entries);
  } catch {
    // Without storage the circuit lasts until the page is left.
  }
};

interface TwinProps {
  /** Shows the lab next to an editor: runs this sketch, and leaves the circuit to `onCircuit`. */
  lab?: {
    sketch: string;
    parts: unknown[];
    onCircuit: (parts: unknown[]) => void;
  };
}

/**
 * The simulated UNO Q from public/zwilling. It runs sketches as JavaScript, so its frame is cut off from the app
 * (no allow-same-origin) and only talks to it through the messages below. See dev-utils/zwilling.
 */
const Twin: React.FC<TwinProps> = ({ lab }: TwinProps) => {
  const { formatMessage } = useI18n();
  const isLight = useThemeStore((state) => state.theme === 'light');
  const frame = useRef<HTMLIFrameElement>(null);
  const latest = useRef(lab);
  latest.current = lab;
  // Fixed for the life of the frame: another address would load it again.
  const [src] = useState(() => {
    const query = [lab && 'app', isLight && 'hell'].filter(Boolean).join('&');
    return `/zwilling/${lab ? 'labor' : 'pinout'}.html${query && `?${query}`}`;
  });

  const send = useCallback(
    (kind: string, data: unknown): void =>
      // The frame has no origin of its own that could be named here.
      frame.current?.contentWindow?.postMessage(
        { zwilling: kind, daten: data },
        '*',
      ),
    [],
  );

  useEffect(() => {
    const onMessage = ({ source, data }: MessageEvent): void => {
      if (!source || source !== frame.current?.contentWindow) return;
      const content = data?.daten;
      if (data?.zwilling === 'bereit') {
        const current = latest.current;
        const entries = loadEntries();
        send('laden', {
          speicher: current
            ? {
                // The detached editor window of the lab has no place here.
                'arduino-labor-ansicht': entries['arduino-labor-ansicht'],
                [LAB_ENTRY]: { teile: current.parts, code: current.sketch },
              }
            : entries,
        });
      } else if (data?.zwilling === 'speichern') {
        const { name, wert } = content ?? {};
        if (typeof name !== 'string' || !name.startsWith('arduino-labor-')) {
          return;
        }
        if (name !== LAB_ENTRY || !latest.current) keepEntry(name, wert);
        else if (
          Array.isArray(wert?.teile) &&
          JSON.stringify(wert.teile).length <= MAX_CHARS
        ) {
          latest.current.onCircuit(wert.teile);
        }
      } else if (data?.zwilling === 'oeffnen') {
        const url = String(content?.url);
        if (url.startsWith('https://')) openLinkExternal(url);
      }
    };
    window.addEventListener('message', onMessage);
    return (): void => window.removeEventListener('message', onMessage);
  }, [send]);

  useEffect(() => send('farbschema', { hell: isLight }), [isLight, send]);

  const sketch = lab?.sketch;
  useEffect(() => {
    if (sketch !== undefined) send('code', { code: sketch });
  }, [sketch, send]);

  return (
    <iframe
      ref={frame}
      className={styles['twin']}
      title={formatMessage(messages.title)}
      src={src}
      sandbox="allow-scripts allow-downloads"
    />
  );
};

export default Twin;
