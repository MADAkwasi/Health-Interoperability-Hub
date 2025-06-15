export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  department: string;
  contact: string;
  status: 'Active' | 'Inactive';
}

export interface Role {
  id: number;
  name: string;
  createdAt: string;
  status: 'Active' | 'Inactive';
  description?: string;
}
