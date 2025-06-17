import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Router,
  // RouterStateSnapshot,
} from '@angular/router';
import { AuthService } from 'app/core/services/auth/auth.service';
// import { UserRole } from '@shared/models/userRoles';

export const roleGuard: CanActivateFn = (
  next: ActivatedRouteSnapshot,
  // state: RouterStateSnapshot,
) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const requiredRoles = next.data['roles'];
  const UserRole = authService.getCurrentUserRole();

  if (requiredRoles.includes(UserRole)) return true;

  router.navigate(['/unauthorized']);
  return false;
};
