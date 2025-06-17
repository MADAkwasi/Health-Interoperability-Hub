import { Routes } from '@angular/router';
// import { roleGuard } from './core/guards/role/role.guard';
// import { UserRole } from './shared/models/userRoles';

export const APP_ROUTES: Routes = [
  {
    path: 'patient',
    loadChildren: () => import('./features/patient/patient.routes').then((m) => m.PATIENT_ROUTES),
    // canActivate: [roleGuard],
    // data: { roles: [UserRole.Patient] },
  },
  {
    path: 'provider',
    loadChildren: () =>
      import('./features/provider/provider.routes').then((m) => m.PROVIDER_ROUTES),
    // canActivate: [roleGuard],
    // data: { roles: [UserRole.Provider] },
  },
  {
    path: 'admin',
    loadChildren: () => import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
    // canActivate: [roleGuard],
    // data: { roles: [UserRole.Admin] },
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' },
];
