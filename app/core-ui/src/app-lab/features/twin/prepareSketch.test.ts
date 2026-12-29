import { readFileSync } from 'node:fs';
import path from 'node:path';

import { describe, expect, it } from 'vitest';

// The script that the frame loads first. It runs on its own here, as in the frame.
const script = readFileSync(
  path.resolve(__dirname, '../../../../../../dev-utils/zwilling/einbau.js'),
  'utf8',
);
window.eval(script);
const prepare = (
  window as unknown as { einbau: { vorbereiten: (code: string) => string } }
).einbau.vorbereiten;

describe('prepareSketch', () => {
  it('writes Monitor output to the serial monitor', () => {
    expect(
      prepare('Bridge.begin();\nMonitor.println("Monitor.x"); // Monitor.y'),
    ).toBe(';\nSerial.println("Monitor.x"); // Monitor.y');
  });

  it('names what only the board can do, with the line', () => {
    const line = (code: string): number | undefined => {
      try {
        prepare(code);
      } catch (err) {
        return (err as { zeile: number }).zeile;
      }
      return undefined;
    };
    expect(line('/* Bridge.call\n */\nBridge.call("x");')).toBe(3);
    expect(
      line('#include <Arduino_LED_Matrix.h>\nArduino_LED_Matrix matrix;'),
    ).toBe(2);
    expect(line('// Bridge.call("x")\nint a = 1;')).toBeUndefined();
  });
});
