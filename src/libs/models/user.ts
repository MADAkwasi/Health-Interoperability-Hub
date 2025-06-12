export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  department: string;
  contact: string;
  status: 'Active' | 'Inactive';
}
