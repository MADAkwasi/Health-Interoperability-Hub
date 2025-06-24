import { Patient } from '@shared/models/patient';

export const patients: Patient[] = [
  {
    id: 'AI6681',
    firstName: 'Dominga',
    lastName: 'Castiello',
    gender: 'Female',
    dateOfBirth: '5/16/1979',
    phoneNumber: '+52 (515) 555-6738',
    email: 'dcastiello0@cloudflare.com',
    address: '358 Jenna Street',
    emergencyContact: {
      name: 'Dominga Castiello',
      phoneNumber: '+380 (703) 985-5086',
    },
    insurance: {
      provider: 'Crooks, Purdy and Stroman',
      number: '4305741407',
    },
    medicalInfo: {
      physician: 'Dominga Castiello',
      bloodType: 'O-',
      height: 1.34,
      weight: 979.96,
    },
    allergies: ['Peanuts'],
    conditions: ['Arthritis', 'Diabetes', 'Stroke', 'Depression'],
  },
  {
    id: 'AV1794',
    firstName: 'Fidel',
    lastName: 'Pautot',
    gender: 'Male',
    dateOfBirth: '12/30/1992',
    phoneNumber: '+355 (220) 356-2736',
    email: 'fpautot1@1688.com',
    address: '77 Kennedy Drive',
    emergencyContact: {
      name: 'Fidel Pautot',
      phoneNumber: '+62 (775) 691-6002',
    },
    insurance: {
      provider: 'Hilpert-Orn',
      number: '8699127936',
    },
    medicalInfo: {
      physician: 'Fidel Pautot',
      bloodType: 'B-',
      height: 2.81,
      weight: 105.1,
    },
    allergies: ['Peanuts', 'Eggs'],
    conditions: ['Hypertension', 'Diabetes', 'Stroke', 'Depression'],
  },
];
