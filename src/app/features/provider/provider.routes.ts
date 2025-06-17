import { Routes } from '@angular/router';
import { DashboardComponent } from 'app/core/layouts/dashboard/dashboard.component';

export const PROVIDER_ROUTES: Routes = [
  {
    path: '',
    component: DashboardComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./presentation/pages/home/home.component').then(
            (Default) => Default.HomePageComponent,
          ),
      },
      {
        path: 'patients',
        loadComponent: () =>
          import('./presentation/pages/patients/patients.component').then(
            (Default) => Default.PatientsPageComponent,
          ),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./presentation/pages/settings/settings.component').then(
            (Default) => Default.SettingsPageComponent,
          ),
      },
    ],
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./presentation/pages/login/login.component').then(
        (Default) => Default.LoginPageComponent,
      ),
  },
];
