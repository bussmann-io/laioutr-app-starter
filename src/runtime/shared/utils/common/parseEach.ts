import type { z } from 'zod/v4';

export const parseEach = <T>(schema: z.ZodType<T>, items: unknown[]) => {
  const results = items.map((item) => schema.safeParse(item));
  return {
    valid: results.flatMap((result) => (result.success ? [result.data] : [])),
    errors: results.flatMap((result) => (result.success ? [] : [result.error])),
  };
};
