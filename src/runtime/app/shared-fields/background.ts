import type { StudioFieldDefinition } from '@laioutr-core/core-types/fields'

export const backgroundFields = [
  {
    type: 'select',
    name: 'background',
    label: 'Background',
    options: [
      {
        label: 'None',
        value: 'none',
      },
      {
        label: 'Default',
        value: 'default',
      },
      {
        label: 'Pale',
        value: 'pale',
      },
      {
        label: 'Solid',
        value: 'solid',
      },
      {
        label: 'Custom',
        value: 'custom',
      },
    ],
  },
  {
    type: 'color',
    name: 'customBackground',
    label: 'Custom background',
    if: ['==', ['get', 'background'], 'custom'],
  },
] as const satisfies StudioFieldDefinition[]
