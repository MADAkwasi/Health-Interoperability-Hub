import { TableColumn, TableRow } from '@shared/models/sharing-table';

export const tableData: TableRow[] = [
  {
    name: 'John Doe',
    role: 'Doctor',
    email: 'john.doe@example.com',
    nameRole: 'John Doe (Doctor)',
    keyman: 'Yes',
  },
  {
    name: 'Jane Smith',
    role: 'Nurse',
    email: 'jane.doe@example.com',
    nameRole: 'Jane Smith (Nurse)',
    keyman: 'No',
  },
  {
    name: 'Alice Johnson',
    role: 'Pharmacist',
    email: 'alice.dee@e.com',
    nameRole: 'Alice Johnson (Pharmacist)',
    keyman: 'Yes',
  },
];
export const tableColumns: TableColumn[] = [
  { key: 'name', label: 'Name (Role)' },
  { key: 'nameRole', label: 'Role' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
  { key: 'keyman', label: 'Key man ?' },
];
