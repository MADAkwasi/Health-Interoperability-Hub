import { SortGroup, User, Role } from '@shared/models';

export const mockedUsers: User[] = [
  {
    id: 1,
    name: 'Dr. John Smith',
    email: 'john.smith@medconnect.com',
    role: 'Doctor',
    department: 'Cardiology',
    contact: '020-345-6789',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Jane Doe',
    email: 'jane.doe@medconnect.com',
    role: 'Doctor',
    department: 'Cardiology',
    contact: '050-876-5432',
    status: 'Active',
  },
  {
    id: 3,
    name: 'Dr. Susan Williams',
    email: 's.williams@medconnect.com',
    role: 'Doctor',
    department: 'Pediatrics',
    contact: '024-123-9876',
    status: 'Active',
  },
  {
    id: 4,
    name: 'Robert Johnson',
    email: 'r.johnson@medconnect.com',
    role: 'Nurse',
    department: 'Orthopedics',
    contact: '054-654-3210',
    status: 'Inactive',
  },
  {
    id: 5,
    name: 'Emily Davis',
    email: 'emily.davis@medconnect.com',
    role: 'Lab Practitioner',
    department: 'Orthopedics',
    contact: '026-987-6543',
    status: 'Active',
  },
  {
    id: 6,
    name: 'Michael Brown',
    email: 'michael.brown@medconnect.com',
    role: 'Patient',
    department: 'N/A',
    contact: '023-567-8901',
    status: 'Active',
  },
  {
    id: 7,
    name: 'Sarah Miller',
    email: 'sarah.miller@medconnect.com',
    role: 'Patient',
    department: 'N/A',
    contact: '059-901-2345',
    status: 'Active',
  },
  {
    id: 8,
    name: 'Sarah Miller',
    email: 'sarah.miller@medconnect.com',
    role: 'Patient',
    department: 'N/A',
    contact: '059-901-2345',
    status: 'Active',
  },
];

export const sortOptions: SortGroup[] = [
  {
    groupLabel: 'Role',
    items: [
      { id: 'Patient', label: 'Patients' },
      { id: 'Doctor', label: 'Doctor' },
      { id: 'Nurse', label: 'Nurse' },
      { id: 'Lab Practitioner', label: 'Lab Practitioner' },
    ],
  },
  {
    groupLabel: 'Department',
    items: [
      { id: 'Orthopedics', label: 'Orthopedics' },
      { id: 'Pediatrics', label: 'Pediatrics' },
      { id: 'Cardiology', label: 'Cardiology' },
    ],
  },
  {
    groupLabel: 'Status',
    items: [
      { id: 'Active', label: 'Active' },
      { id: 'Inactive', label: 'Inactive' },
    ],
  },
];

export const mockedRoles: Role[] = [
  {
    id: 1,
    name: 'Patient',
    createdAt: '2022-01-01',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Doctor',
    createdAt: '2022-01-01',
    status: 'Active',
  },
  {
    id: 3,
    name: 'Nurse',
    createdAt: '2022-01-01',
    status: 'Active',
  },
];
