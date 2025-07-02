import { inject, Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';
import { Observable } from 'rxjs';
import { UserResponse, User, UserDataResponse, ProivderInfo, PatientInfo } from '@shared/models';
import { endpoints } from '@shared/constants/endpoints';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly apiService = inject(ApiService);
  private readonly endpoints = endpoints.user;

  public getUserInfo(): Observable<UserResponse> {
    return this.apiService.get<UserResponse>(this.endpoints.getInfo);
  }

  public changeUserPassword(
    currentPassword: string,
    newPassword: string,
    confirmPassword: string,
  ): Observable<void> {
    return this.apiService.put(this.endpoints.updatePassword, {
      currentPassword,
      newPassword,
      confirmPassword,
    });
  }

  public updateUserInfo(userInfo: ProivderInfo | PatientInfo): Observable<void> {
    return this.apiService.put(this.endpoints.updateUserInfo, userInfo);
  }

  public updateMfa(enabled: boolean, method: string | null): Observable<UserResponse> {
    return this.apiService.put(this.endpoints.updateTwoFactor, {
      enabled,
      method,
    });
  }

  public createUser(userData: User): Observable<UserDataResponse> {
    return this.apiService.post<UserDataResponse>(this.endpoints.registerUser, userData);
  }

  public updateUser(id: number, userData: User): Observable<UserDataResponse> {
    return this.apiService.put<UserDataResponse>(this.endpoints.handleUser(id), userData);
  }

  public toggleStatus(id: number): Observable<UserDataResponse> {
    return this.apiService.put<UserDataResponse>(`auth/users/${id}/set-status`, {});
  }

  public getUsers(params?: {
    sort?: string[];
    page?: number;
    size?: number;
  }): Observable<UserDataResponse> {
    const queryParts: string[] = [];

    if (params?.sort?.length) {
      queryParts.push(...params.sort.map((param) => `sort=${param}`));
    }

    if (params?.page !== undefined) {
      queryParts.push(`page=${params.page}`);
    }

    if (params?.size !== undefined) {
      queryParts.push(`size=${params.size}`);
    }

    const queryString = queryParts.length ? `?${queryParts.join('&')}` : '';
    const url = `auth/users${queryString}`;
    return this.apiService.get<UserDataResponse>(url);
  }

  public deleteUser(id: number): Observable<UserDataResponse> {
    return this.apiService.delete(this.endpoints.handleUser(id));
  }
}
