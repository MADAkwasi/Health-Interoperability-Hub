import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User, UserDataResponse } from '../../../shared/models/user';
import { ApiService } from '../api/api.service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly apiService = inject(ApiService);

  public createUser(userData: User): Observable<UserDataResponse> {
    return this.apiService['post']<UserDataResponse>(`auth/users/register`, userData);
  }

  public updateUser(id: number, userData: User): Observable<UserDataResponse> {
    return this.apiService['put']<UserDataResponse>(`auth/users/${id}`, userData);
  }

  public getUsers(): Observable<UserDataResponse> {
    return this.apiService['get']<UserDataResponse>(`auth/users`);
  }

  public deleteUser(id: number): Observable<UserDataResponse> {
    return this.apiService['delete'](`auth/users/${id}`);
  }
}
