import { inject, Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';
import { Observable } from 'rxjs';
import { UserProfile, UserResponse, User, UserDataResponse } from '@shared/models';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly apiService = inject(ApiService);

  public getUserInfo(): Observable<UserResponse> {
    return this.apiService.get<UserResponse>('auth/users/me/profile');
  }

  public changeUserPassword(
    currentPassword: string,
    newPassword: string,
    confirmPassword: string,
  ): Observable<void> {
    return this.apiService.put('auth/users/me/password', {
      currentPassword,
      newPassword,
      confirmPassword,
    });
  }

  public updateUserInfo(
    userInfo: Omit<UserProfile, 'twoFactorMethod' | 'twoFactorEnabled' | 'roles' | 'id'>,
  ): Observable<void> {
    return this.apiService.put('auth/users/me', userInfo);
  }

  public updateMfa(enabled: boolean, method: string | null): Observable<UserResponse> {
    return this.apiService.put('auth/users/me/two-factor', {
      enabled,
      method,
    });
  }

  public createUser(userData: User): Observable<UserDataResponse> {
    return this.apiService.post<UserDataResponse>(`auth/users/register`, userData);
  }

  public updateUser(id: number, userData: User): Observable<UserDataResponse> {
    return this.apiService.put<UserDataResponse>(`auth/users/${id}`, userData);
  }

  public getUsers(): Observable<UserDataResponse> {
    return this.apiService.get<UserDataResponse>(`auth/users`);
  }

  public deleteUser(id: number): Observable<UserDataResponse> {
    return this.apiService.delete(`auth/users/${id}`);
  }
}
