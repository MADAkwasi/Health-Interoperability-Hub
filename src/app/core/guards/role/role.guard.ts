import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router } from '@angular/router';
import { AuthService } from 'app/core/services/auth/auth.service';

export const roleGuard: CanActivateFn = (next: ActivatedRouteSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const requiredRoles = next.data['roles'];
  const UserRole = authService.getCurrentUserRole();

  if (requiredRoles.includes(UserRole)) return true;

  router.navigate(['/unauthorized']);
  return false;
};
