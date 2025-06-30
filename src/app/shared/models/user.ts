/* eslint-disable no-unused-vars */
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

interface Dosage {
  amount: string;
  unit: string;
}

export interface PatientVitals {
  id: number;
  title: string;
  dosage: Dosage;
  state: 'Normal' | 'Elevated';
}

export interface PatientImmunization {
  id: number;
  title: string;
  date: string;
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
  title: string;
  department: string;
  licenseNumber: string;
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

export interface ProivderInfo {
  email: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  phoneNumber: string;
  profilePictureUrl: string;
  title: string;
  department: string;
  licenseNumber: string;
  bio: string;
}

export interface PatientInfo {
  email: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: Gender;
  phoneNumber: string;
  profilePictureUrl: string;
  residentialAddress: string;
}
