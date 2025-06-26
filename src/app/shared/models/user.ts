export interface User {
  id?: number;
  firstName: string;
  lastName: string;
  roles: Role[];
  email?: string;
  department: string;
  contact?: string;
  active?: boolean;
}

export interface UserDataResponse {
  message: string;
  content: User[];
  pageable: Pageable;
}

interface Pageable {
  pageNumber: number;
  pageSize: number;
}

export interface RolesResponse {
  message: string;
  data: Role[];
}

export interface Role {
  id?: number;
  name: string;
  createdAt?: string;
  permissions?: number[];
  status?: 'Active' | 'Inactive';
  description?: string;
}

export interface UserRecord {
  id: number;
  title: string;
  date: string;
  state: string;
  desc: string;
}

export interface UserMedicationRecord {
  id: number;
  title: string;
  dose: string;
  routine: string;
  startDate: string;
}

export interface AllegiesAndConditions {
  id: number;
  name: string;
}
