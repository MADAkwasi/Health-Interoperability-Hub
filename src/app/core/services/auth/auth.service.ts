import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ApiService } from '../api/api.service';
import { LoginRequest, LoginResponse, Role } from '@shared/models/auth';
import { UserRole } from '@shared/models/userRoles';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiService = inject(ApiService);

  public login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.apiService['post']<LoginResponse>('auth/login', credentials).pipe(
      tap((res) => {
        localStorage.setItem('accessToken', res.accessToken);
        localStorage.setItem('user', JSON.stringify(res.roles));
      }),
    );
  }

  public logout(): void {
    localStorage.removeItem('accessToken');
  }

  public isAuthenticated(): boolean {
    return !!localStorage.getItem('accessToken');
  }

  public getToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  public getUserRole(): UserRole | null {
    try {
      const userJson = localStorage.getItem('user') ?? '[]';
      const user = JSON.parse(userJson);
      const userRoles = user.map((role: Role) => role.name);

      if (!userRoles.length) return null;
      if (userRoles.includes('ADMIN')) return 'admin' as UserRole;
      return userRoles[0].toLowerCase() as UserRole;
    } catch (e) {
      console.error(e);
      return null;
    }
  }

  public sendVerificationCode(email: string, resend: boolean): Observable<void> {
    if (resend) return this.apiService['post'](`auth/password/reset/resend?email=${email}`);
    else return this.apiService['post'](`auth/password/reset/initiate?email=${email}`);
  }

  public verifyCode(token: string): Observable<void> {
    return this.apiService['post'](`auth/password/reset/verify-token?token=${token}`);
  }

  public setPassword(token: string, password: string): Observable<void> {
    return this.apiService['post'](`auth/password/set`, { token, password });
  }
}
