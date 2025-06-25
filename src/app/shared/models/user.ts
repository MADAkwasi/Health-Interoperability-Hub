/* eslint-disable no-unused-vars */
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

export interface UserResponse {
  success: boolean;
  message: string;
  data: UserProfile;
  timestamp: string;
}

export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: Gender;
  phoneNumber: string;
  profilePictureUrl: string;
  bio: string;
  residentialAddress: string;
  twoFactorEnabled: boolean;
  twoFactorMethod: string;
  roles: UserRole[];
}

export interface UserRole {
  id: number;
  name: string;
  Description: string;
}

export enum Gender {
  Male = 'MALE',
  Female = 'Female',
  Null = '',
}
