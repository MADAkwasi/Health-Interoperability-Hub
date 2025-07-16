import { DeidentificationCategory } from '@shared/models/de-identification';

export const deidentificationRules: DeidentificationCategory[] = [
  {
    category: 'Direct Identifiers',
    rules: [
      {
        field: 'Patient Names',
        actions: [
          { label: 'Remove completely', formControlName: 'patientNamesRemove' },
          { label: 'Replace with generic identifiers', formControlName: 'patientNamesReplace' },
        ],
      },
    ],
  },
  {
    category: 'Dates',
    rules: [
      {
        field: 'Birth dates',
        actions: [
          { label: 'Show only year', formControlName: 'birthDatesShowYear' },
          { label: 'Mask completely', formControlName: 'birthDatesMask' },
        ],
      },
      {
        field: 'Death dates',
        actions: [
          { label: 'Show only year', formControlName: 'deathDatesShowYear' },
          { label: 'Mask completely', formControlName: 'deathDatesMask' },
        ],
      },
    ],
  },
  {
    category: 'Demographics',
    rules: [
      {
        field: 'Age',
        actions: [{ label: 'Change to range', formControlName: 'ageChangeToRange' }],
      },
      {
        field: 'Death dates',
        actions: [
          { label: 'Show only year', formControlName: 'demographicsDeathDatesShowYear' },
          { label: 'Mask completely', formControlName: 'demographicsDeathDatesMask' },
        ],
      },
      {
        field: 'Diagnoses',
        actions: [{ label: 'Group into broader categories', formControlName: 'diagnosesGroup' }],
      },
      {
        field: 'Geographic data',
        actions: [
          { label: 'Generalize to larger regions', formControlName: 'geographicDataGeneralize' },
        ],
      },
    ],
  },
  {
    category: 'Insurance',
    rules: [
      {
        field: 'Policy Number',
        actions: [{ label: 'Remove completely', formControlName: 'policyNumberRemove' }],
      },
      {
        field: 'Provider',
        actions: [{ label: 'Remove completely', formControlName: 'providerRemove' }],
      },
      {
        field: 'Broader Category',
        actions: [{ label: 'private or public', formControlName: 'broaderCategory' }],
      },
    ],
  },
];
