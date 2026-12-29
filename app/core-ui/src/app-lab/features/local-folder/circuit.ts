/** The circuit of an app, next to its app.yaml. The lab on the web page opens the same format. */
export const CIRCUIT_FILE = 'schaltung.json';

const FORMAT = { format: 'arduino-labor', version: 1, board: 'unoq' };

/** The parts on the breadboard, none without a file, or undefined if the file is not a circuit. */
export const parseCircuit = (text?: string): unknown[] | undefined => {
  if (!text?.trim()) return [];
  try {
    const { format, teile } = JSON.parse(text) ?? {};
    return format === FORMAT.format && Array.isArray(teile) ? teile : undefined;
  } catch {
    return undefined;
  }
};

export const formatCircuit = (parts: unknown[]): string =>
  `${JSON.stringify({ ...FORMAT, teile: parts }, null, 2)}\n`;
