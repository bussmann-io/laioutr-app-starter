import { expect, it } from 'vitest';
import { z } from 'zod/v4';
import { parseEach } from './parseEach';

it('keeps the valid items when one is broken', () => {
  const { valid, errors } = parseEach(z.object({ id: z.string() }), [{ id: 'a' }, { id: 1 }, { id: 'b' }]);
  expect(valid).toEqual([{ id: 'a' }, { id: 'b' }]);
  expect(errors).toHaveLength(1);
});
