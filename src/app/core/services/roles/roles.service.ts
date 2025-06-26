import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Role, RolesResponse } from '../../../shared/models/user';
import { PermissionsResponse } from '@shared/models';
import { ApiService } from '../api/api.service';

@Injectable({
  providedIn: 'root',
})
export class RoleService {
  private readonly apiService = inject(ApiService);

  public getRoles(): Observable<RolesResponse> {
    return this.apiService['get']<RolesResponse>(`auth/admin/roles`);
  }

  public getPermissions(): Observable<PermissionsResponse> {
    return this.apiService['get']<PermissionsResponse>(`auth/admin/permissions`, {});
  }

  public createRole(roleData: Role): Observable<RolesResponse> {
    return this.apiService['post']<RolesResponse>(`auth/admin/roles`, roleData);
  }

  public updateRole(data: { id: number; roleData: Role }): Observable<RolesResponse> {
    return this.apiService['put']<RolesResponse>(`auth/admin/roles/${data.id}`, data.roleData);
  }

  public updateRoleStatus(id: number): Observable<RolesResponse> {
    return this.apiService['patch']<RolesResponse>(`auth/admin/roles/${id}`, {});
  }

  public deleteRole(id: number): Observable<RolesResponse> {
    return this.apiService['delete']<RolesResponse>(`auth/admin/roles/${id}`);
  }
}
