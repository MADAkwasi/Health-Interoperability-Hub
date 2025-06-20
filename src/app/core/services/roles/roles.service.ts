import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserRole } from 'app/shared/models/userRoles';
import { Role, User } from '../../../shared/models/user';
import { PermissionsResponse } from '@shared/models';

@Injectable({
  providedIn: 'root',
})
export class RoleService {
  private readonly currentUserRole = signal<UserRole | null>(null);

  // eslint-disable-next-line no-unused-vars
  constructor(private http: HttpClient) {}

  public createUser(userData: User): Observable<User> {
    return this.http.post<User>(
      `https://auth.degeneral.space/api/v1/auth/users/register`,
      userData,
    );
  }

  public getUsers(): Observable<PermissionsResponse> {
    return this.http.get<PermissionsResponse>(`https://api.degeneral.space/api/v1/auth/users`);
  }

  public getRoles(): Observable<PermissionsResponse> {
    return this.http.get<PermissionsResponse>(`https://api.degeneral.space/api/v1/auth/users`);
  }

  public getPermissions(): Observable<PermissionsResponse> {
    return this.http.get<PermissionsResponse>(
      `https://degeneral.space/api/v1/auth/admin/permissions`,
    );
  }

  public createRole(roleData: Role): Observable<Role> {
    return this.http.post<Role>(`https://auth.degeneral.space/api/v1/auth/admin/roles`, roleData);
  }

  public updateRole(data: { id: number; roleData: Role }): Observable<Role> {
    return this.http.put<Role>(
      `https://auth.degeneral.space/api/v1/auth/admin/roles/${data.id}`,
      data.roleData,
    );
  }

  public updateRoleStatus(id: number): Observable<Role> {
    return this.http.patch<Role>(`https://auth.degeneral.space/api/v1/auth/admin/roles/${id}`, {});
  }

  public deleteRole(id: number): Observable<Role> {
    return this.http.delete<Role>(`https://auth.degeneral.space/api/v1/auth/admin/roles/${id}`, {});
  }
}
