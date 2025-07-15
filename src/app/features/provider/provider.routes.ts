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
        path: 'patients/messages',
        loadComponent: () =>
          import('./presentation/pages/message/message.component').then(
            (Default) => Default.MessagePageComponent,
          ),
        children: [
          {
            path: '',
            loadComponent: () =>
              import('./presentation/components/empty-inbox/empty-inbox.component').then(
                (Default) => Default.EmptyInboxComponent,
              ),
          },
          {
            path: ':roomId',
            loadComponent: () =>
              import('./presentation/components/active-inbox/active-inbox.component').then(
                (Default) => Default.ActiveInboxComponent,
              ),
          },
        ],
      },
      {
        path: 'patients/:id',
        loadComponent: () =>
          import('./presentation/pages/patient/patient.component').then(
            (Default) => Default.PatientPageComponent,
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
];
