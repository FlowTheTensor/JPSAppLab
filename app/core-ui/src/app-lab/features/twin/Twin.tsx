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

type Page = 'labor' | 'pinout';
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
  const [page, setPage] = useState<Page>(lab ? 'labor' : 'pinout');
  const [html, setHtml] = useState<string>();
  const [failed, setFailed] = useState(false);

  // The page is fetched here and handed to the frame as a whole. The release policy (csp_policy.go) forbids frames
  // with an address, and WebView2 does not pass requests of a cut-off frame on to Wails.
  useEffect(() => {
    let current = true;
    // As it is when the page opens: a later change must not load the page again.
    const options = [
      latest.current && 'app',
      useThemeStore.getState().theme === 'light' && 'hell',
    ].filter(Boolean);
    setFailed(false);
    fetch(`/zwilling/${page}.html`)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.text();
      })
      .then((text) => {
        if (!current) return;
        setHtml(
          text.replace('<html ', `<html data-optionen="${options.join(' ')}" `),
        );
      })
      .catch((error) => {
        console.error('The digital twin could not be loaded', error);
        if (current) setFailed(true);
      });
    return (): void => {
      current = false;
    };
  }, [page]);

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
      } else if (data?.zwilling === 'seite') {
        if (content?.name === 'labor' || content?.name === 'pinout') {
          setPage(content.name);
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

  if (failed) {
    return <p role="alert">{formatMessage(messages.failed)}</p>;
  }

  return (
    <iframe
      ref={frame}
      className={styles['twin']}
      title={formatMessage(messages.title)}
      srcDoc={html}
      sandbox="allow-scripts allow-downloads"
    />
  );
};

export default Twin;
