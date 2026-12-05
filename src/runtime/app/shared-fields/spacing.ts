import type { StudioFieldDefinition } from '@laioutr-core/core-types/fields'

const spacingField = <const Name extends string>(name: Name, label: string) =>
  ({
    type: 'select',
    name,
    label,
    options: [
      {
        label: 'None',
        value: 'none',
      },
      {
        label: 'S',
        value: 's',
      },
      {
        label: 'M',
        value: 'm',
      },
      {
        label: 'L',
        value: 'l',
      },
    ],
  }) as const satisfies StudioFieldDefinition

export const spacingFields = [spacingField('margin', 'Margin'), spacingField('padding', 'Padding')] as const
