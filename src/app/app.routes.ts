import { Routes } from '@angular/router';
import { AuthGuard } from '@core/guards/auth/auth.guard';
import { RoleGuard } from '@core/guards/role/role.guard';

export const APP_ROUTES: Routes = [
  {
    path: 'patient',
    loadChildren: () => import('./features/patient/patient.routes').then((m) => m.PATIENT_ROUTES),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['patient'] },
  },
  {
    path: 'provider',
    loadChildren: () =>
      import('./features/provider/provider.routes').then((m) => m.PROVIDER_ROUTES),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['provider'] },
  },
  {
    path: 'admin',
    loadChildren: () => import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['admin'] },
  },
  {
    path: 'login',
    loadComponent: () =>
      import('@shared/components/login/login.component').then(
        (Default) => Default.LoginPageComponent,
      ),
  },
  {
    path: 'set-password',
    loadComponent: () =>
      import('@shared/components/set-password/set-password.component').then(
        (Default) => Default.SetPasswordComponent,
      ),
  },
  {
    path: 'mfa',
    loadComponent: () =>
      import('@shared/components/mfa/mfa.component').then((Default) => Default.MfaPageComponent),
  },
  {
    path: 'unauthorized',
    loadComponent: () =>
      import('@shared/components/unauthorized/unauthorized.component').then(
        (Default) => Default.UnauthorizedPageComponent,
      ),
  },
  {
    path: 'help',
    loadComponent: () =>
      import('@core/layouts/dashboard/dashboard.component').then(
        (Default) => Default.DashboardComponent,
      ),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['patient', 'provider'] },
    children: [
      {
        path: 'support',
        loadComponent: () =>
          import('@shared/components/support/support.component').then(
            (Default) => Default.SupportPageComponent,
          ),
      },
      {
        path: 'tickets',
        loadComponent: () =>
          import('@shared/components/tickets/tickets.component').then(
            (Default) => Default.TicketsPageComponent,
          ),
      },
      {
        path: 'getting-started',
        loadComponent: () =>
          import(
            '@shared/components/help-support-pages/getting-started/getting-started.component'
          ).then((Default) => Default.GettingStartedPageComponent),
      },
      {
        path: 'patients',
        loadComponent: () =>
          import('@shared/components/help-support-pages/patients/patients-support.component').then(
            (Default) => Default.PatientSupportPageComponent,
          ),
        data: { roles: ['provider'] },
      },
      {
        path: 'sharing',
        loadComponent: () =>
          import('./features/patient/presentation/pages/support/sharing/sharing.component').then(
            (Default) => Default.SharingComponent,
          ),
        data: { roles: ['patient'] },
      },
      {
        path: 'records',
        loadComponent: () =>
          import('./features/patient/presentation/pages/support/records/records.component').then(
            (Default) => Default.RecordsComponent,
          ),
        data: { roles: ['patient'] },
      },
      {
        path: 'appointments',
        loadComponent: () =>
          import(
            './features/patient/presentation/pages/support/appointments/appointments.component'
          ).then((Default) => Default.AppointmentsComponent),
        data: { roles: ['patient'] },
      },
      {
        path: 'chat',
        loadComponent: () =>
          import('./features/patient/presentation/pages/support/chat/chat.component').then(
            (Default) => Default.ChatComponent,
          ),
        data: { roles: ['patient'] },
      },
      {
        path: 'account',
        loadComponent: () =>
          import('@shared/components/help-support-pages/account/account-support.component').then(
            (Default) => Default.AccountSupportPageComponent,
          ),
      },
    ],
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: '**',
    loadComponent: () =>
      import('@shared/components/not-found/not-found.component').then(
        (Default) => Default.NotFoundPageComponent,
      ),
  },
];
