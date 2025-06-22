import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ApiService } from '../api/api.service';
import { LoginRequest, LoginResponse } from '@shared/models/auth';

@Injectable({ providedIn: 'root' })
export class AuthService extends ApiService {
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.post<LoginResponse>('auth/login', credentials).pipe(
      tap((res) => localStorage.setItem('accessToken', res.accessToken)),
    );
  }

  logout(): void {
    localStorage.removeItem('accessToken');
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('accessToken');
  }

  getToken(): string | null {
    return localStorage.getItem('accessToken');
  }
}
