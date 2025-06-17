import { Injectable, signal } from '@angular/core';
import { UserRole } from 'app/shared/models/userRoles';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly currentUserRole = signal<UserRole | null>(null);

  public login(role: UserRole): void {
    this.currentUserRole.set(role);
    localStorage.setItem('userRole', role);
  }

  public logout(): void {
    this.currentUserRole.set(null);
    localStorage.removeItem('userRole');
  }

  public getCurrentUserRole(): UserRole | null {
    return this.currentUserRole() ?? (localStorage.getItem('userRole') as UserRole);
  }

  public isLoggedIn(): boolean {
    return !!this.getCurrentUserRole();
  }
}
