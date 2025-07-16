import { DeidentificationRule } from '@shared/models/de-identification';

export const deidentificationRules: DeidentificationRule[] = [
  {
    category: 'Direct Identifiers',
    rules: [
      {
        field: 'Patient Names',
        actions: ['Remove completely', 'Replace with generic identifiers'],
      },
    ],
  },
  {
    category: 'Dates',
    rules: [
      {
        field: 'Birth dates',
        actions: ['Show only year', 'Mask completely'],
      },
      {
        field: 'Death dates',
        actions: ['Show only year', 'Mask completely'],
      },
    ],
  },
  {
    category: 'Demographics',
    rules: [
      {
        field: 'Age',
        actions: ['Change to range'],
      },
      {
        field: 'Death dates',
        actions: ['Show only year', 'Mask completely'],
      },
      {
        field: 'Diagnoses',
        actions: ['Group into broader categories'],
      },
      {
        field: 'Geographic data',
        actions: ['Generalize to larger regions'],
      },
    ],
  },
  {
    category: 'Insurance',
    rules: [
      {
        field: 'Policy Number',
        actions: ['Remove completely'],
      },
      {
        field: 'Provider',
        actions: ['Remove completely'],
      },
      {
        field: 'Broader Category',
        actions: ['Broader Category (private or public)'],
      },
    ],
  },
];
