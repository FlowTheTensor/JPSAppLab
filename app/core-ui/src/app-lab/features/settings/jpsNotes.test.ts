import { describe, expect, it } from 'vitest';

import { PATCH_NOTES } from './jpsNotes';

describe('patch notes', () => {
  it('leave out the version only in the newest entry', () => {
    const [, ...older] = PATCH_NOTES;
    for (const { version } of older) {
      expect(version).toMatch(/^\d{4}-\d\d-\d\d_v\d+$/);
    }
  });
});
