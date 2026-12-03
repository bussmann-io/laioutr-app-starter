import { expect, it } from 'vitest';
import type { StudioFieldsetDefinition } from '@laioutr-core/core-types/fields';
import type { BlockDefinition, SectionDefinition } from '@laioutr-core/core-types/frontend';

type Definition = BlockDefinition & Partial<Pick<SectionDefinition, 'slots'>>;

const components = import.meta.glob<{ definition: Definition }>(['./sections/**/*.vue', './blocks/**/*.vue'], { eager: true });
const tokens = import.meta.glob<Record<string, string>>(['../shared/tokens/*.ts', '../shared/page-types/*.ts'], { eager: true });

const fieldsOf = (parent: string, fieldsets: StudioFieldsetDefinition[] = []): string[] =>
  fieldsets
    .flatMap(({ fields }) => fields)
    .filter(({ type }) => type !== 'info')
    .flatMap((field) => {
      const name = `${parent}.${field.name}`;
      return [`${name} (${field.type})`, ...('schema' in field ? fieldsOf(name, field.schema) : [])];
    });

it('keeps the names that Studio has stored', async () => {
  const names = [
    ...Object.values(components).flatMap(({ definition: { component, schema, slots = [] } }) => [
      component,
      ...slots.map((slot) => `${component} slot ${slot.name}`),
      ...fieldsOf(component, schema),
    ]),
    ...Object.values(tokens)
      .flatMap((module) => Object.values(module))
      .filter((token) => token.includes('/')),
  ];

  await expect(`${names.join('\n')}\n`).toMatchFileSnapshot(
    '../../../test/studioNames.txt',
    'Pages in Studio lose every section, field or query whose name is gone. If you only added names, run this test with -u'
  );
});
