import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ApiService } from '../api/api.service';
import { LoginRequest, LoginResponse, Role } from '@shared/models/auth';
import { UserRole } from '@shared/models/userRoles';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiService = inject(ApiService);

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.apiService['post']<LoginResponse>('auth/login', credentials).pipe(
      tap((res) => {
        localStorage.setItem('accessToken', res.accessToken);
        localStorage.setItem('user', JSON.stringify(res.roles));
      }),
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

  getUserRole(): UserRole | null {
    try {
      const userJson = localStorage.getItem('user') ?? '[]';
      const user = JSON.parse(userJson);
      const userRoles = user.map((role: Role) => role.name);

      if (!userRoles.length) return null;
      if (userRoles.includes('ADMIN')) return 'admin' as UserRole;
      return userRoles[0] as UserRole;
    } catch (e) {
      console.error(e);
      return null;
    }
  }
}
