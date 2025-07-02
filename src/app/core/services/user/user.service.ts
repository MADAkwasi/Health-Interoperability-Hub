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

  public getUsers(): Observable<UserDataResponse> {
    return this.apiService.get<UserDataResponse>(this.endpoints.getUsers);
  }

  public deleteUser(id: number): Observable<UserDataResponse> {
    return this.apiService.delete(this.endpoints.handleUser(id));
  }
}
