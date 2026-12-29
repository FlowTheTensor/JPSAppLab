import { describe, expect, it } from 'vitest';

import { formatCircuit, parseCircuit } from './circuit';

describe('circuit', () => {
  it('reads what it wrote', () => {
    const parts = [{ id: 't1', typ: 'led', a: 'b:1:a', b: 'b:2:a' }];
    expect(parseCircuit(formatCircuit(parts))).toEqual(parts);
  });

  it('starts empty without a file and rejects other files', () => {
    expect(parseCircuit(undefined)).toEqual([]);
    expect(parseCircuit('')).toEqual([]);
    expect(parseCircuit('{ "teile": [')).toBeUndefined();
    expect(parseCircuit('null')).toBeUndefined();
    expect(parseCircuit('{ "teile": [] }')).toBeUndefined();
  });
});
