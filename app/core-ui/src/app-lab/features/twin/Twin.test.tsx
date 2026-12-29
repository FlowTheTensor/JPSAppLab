import { act, render, screen, waitFor } from '@testing-library/react';
import { IntlProvider } from 'react-intl';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const openLinkExternal = vi.hoisted(() => vi.fn());
vi.mock(
  '@cloud-editor-mono/domain/src/services/services-by-app/app-lab',
  () => ({ openLinkExternal }),
);

import { useThemeStore } from '../../providers/theme/theme';
import Twin from './Twin';

const NAME = 'arduino-labor-unoq';

const show = (
  lab?: React.ComponentProps<typeof Twin>['lab'],
): { frame: HTMLIFrameElement; sent: unknown[]; say: typeof say } => {
  render(
    <IntlProvider locale="en" onError={(): void => undefined}>
      <Twin lab={lab} />
    </IntlProvider>,
  );
  const frame = screen.getByTitle<HTMLIFrameElement>(/Digital twin/);
  const sent: unknown[] = [];
  vi.spyOn(frame.contentWindow!, 'postMessage').mockImplementation(((
    message: unknown,
  ) => sent.push(message)) as never);
  const say = (
    zwilling: string,
    daten?: unknown,
    source: Window | null = frame.contentWindow,
  ): void =>
    act(() => {
      window.dispatchEvent(
        new MessageEvent('message', { source, data: { zwilling, daten } }),
      );
    });
  return { frame, sent, say };
};

describe('Twin', () => {
  beforeEach(() => {
    localStorage.clear();
    openLinkExternal.mockClear();
    vi.stubGlobal(
      'fetch',
      vi.fn((url: string) =>
        Promise.resolve(new Response(`<html lang="de">${url}`)),
      ),
    );
    useThemeStore.setState({ theme: 'light' });
  });

  it('keeps the frame, which runs sketches, away from the app', async () => {
    const { frame, say } = show();
    // The release policy blocks frames with an address, so the page has to be embedded.
    expect(frame.hasAttribute('src')).toBe(false);
    expect(frame.getAttribute('sandbox')).not.toContain('allow-same-origin');
    await waitFor(() =>
      expect(frame.srcdoc).toBe(
        '<html data-optionen="hell" lang="de">/zwilling/pinout.html',
      ),
    );
    say('seite', { name: '../index' });
    say('seite', { name: 'labor' });
    await waitFor(() => expect(frame.srcdoc).toContain('/zwilling/labor.html'));
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('says so when the page is missing', async () => {
    vi.mocked(fetch).mockResolvedValue(new Response('', { status: 404 }));
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    show();
    expect((await screen.findByRole('alert')).textContent).toContain(
      'could not be loaded',
    );
  });

  it('keeps the circuit of the lab for the next time', () => {
    const first = show();
    first.say('speichern', { name: NAME, wert: { teile: [1], code: 'x' } });
    first.say('speichern', { name: 'app-lab-theme', wert: 'dark' });
    first.say('bereit');
    expect(first.sent).toEqual([
      {
        zwilling: 'laden',
        daten: { speicher: { [NAME]: { teile: [1], code: 'x' } } },
      },
    ]);
  });

  it('runs the sketch of the folder and hands over its circuit', async () => {
    const onCircuit = vi.fn();
    const { frame, sent, say } = show({
      sketch: 'void setup() {}',
      parts: [],
      onCircuit,
    });
    await waitFor(() =>
      expect(frame.srcdoc).toBe(
        '<html data-optionen="app hell" lang="de">/zwilling/labor.html',
      ),
    );
    say('bereit');
    expect(sent[0]).toMatchObject({
      daten: { speicher: { [NAME]: { teile: [], code: 'void setup() {}' } } },
    });
    say('speichern', { name: NAME, wert: { teile: [{ typ: 'led' }] } });
    expect(onCircuit).toHaveBeenCalledWith([{ typ: 'led' }]);
    expect(localStorage.getItem('jps:twin')).toBeNull();
  });

  it('opens web pages in the browser and ignores everyone else', () => {
    const { say } = show();
    say('oeffnen', { url: 'file:///C:/x' });
    say('oeffnen', { url: 'https://example.com' }, window);
    expect(openLinkExternal).not.toHaveBeenCalled();
    say('oeffnen', { url: 'https://www.bsnes.de/' });
    expect(openLinkExternal).toHaveBeenCalledWith('https://www.bsnes.de/');
  });
});
