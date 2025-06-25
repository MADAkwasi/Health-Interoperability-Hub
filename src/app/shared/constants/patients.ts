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
    visits: [
      {
        date: '1/15/2023',
        type: 'Check-up',
        doctor: 'Dr. Smith',
        visitNotes: 'Routine annual check-up. Patient reported increased joint pain.',
      },
      {
        date: '3/22/2023',
        type: 'Follow-up',
        doctor: 'Dr. Johnson',
        visitNotes: 'Follow-up on diabetes management. Adjusted medication dosage.',
      },
      {
        date: '5/10/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Lee',
        visitNotes: 'Patient presented with severe headache. Ruled out stroke.',
      },
      {
        date: '8/5/2023',
        type: 'Follow-up',
        doctor: 'Dr. Smith',
        visitNotes: 'Depression screening. Recommended therapy sessions.',
      },
      {
        date: '11/20/2023',
        type: 'Check-up',
        doctor: 'Dr. Johnson',
        visitNotes: 'Post-treatment evaluation. Patient showing improvement.',
      },
    ],
  },
  {
    id: 'UA3319',
    firstName: 'Ferrell',
    lastName: 'Cooke',
    gender: 'Male',
    dateOfBirth: '8/4/1980',
    phoneNumber: '+1 (229) 353-3403',
    email: 'fcooke2@over-blog.com',
    address: '497 Farmco Plaza',
    emergencyContact: {
      name: 'Ferrell Cooke',
      phoneNumber: '+61 (975) 356-3666',
    },
    insurance: {
      provider: 'Mayer Group',
      number: '4093454345',
    },
    medicalInfo: {
      physician: 'Ferrell Cooke',
      bloodType: 'O-',
      height: 0.62,
      weight: 352.97,
    },
    allergies: ['Shellfish', 'Soy'],
    conditions: ['Hypertension'],
    visits: [
      {
        date: '1/20/2023',
        type: 'Check-up',
        doctor: 'Dr. Patel',
        visitNotes: 'Routine blood pressure check. Readings elevated.',
      },
      {
        date: '3/15/2023',
        type: 'Follow-up',
        doctor: 'Dr. Patel',
        visitNotes: 'Started new blood pressure medication.',
      },
      {
        date: '5/22/2023',
        type: 'Acute Visit',
        doctor: 'Dr. Kim',
        visitNotes: 'Severe headache and dizziness. Adjusted medication.',
      },
      {
        date: '8/10/2023',
        type: 'Follow-up',
        doctor: 'Dr. Patel',
        visitNotes: 'BP under better control. Continue current regimen.',
      },
      {
        date: '11/5/2023',
        type: 'Check-up',
        doctor: 'Dr. Kim',
        visitNotes: 'Annual physical. Recommended lifestyle changes.',
      },
    ],
  },
];
