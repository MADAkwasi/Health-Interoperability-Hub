export interface PermissionsResponse {
  success: boolean;
  message: string;
  data: Permission[];
}
export interface Permission {
  id: number;
  name: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface RolePermissionResponse {
  success: boolean;
  message: string;
  data: Roles;
}

export interface Roles {
  id: number;
  name: string;
  createdAt?: string;
  permissions: Permission[];
  active?: boolean;
  description?: string;
}
