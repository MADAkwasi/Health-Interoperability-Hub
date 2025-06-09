import { Routes } from '@angular/router';
import { DashboardComponent } from '@libs/core/layouts/dashboard/dashboard.component';

export const routes: Routes = [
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
