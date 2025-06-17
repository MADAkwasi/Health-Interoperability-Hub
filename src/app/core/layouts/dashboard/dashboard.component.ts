import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { ButtonComponent } from '@shared/components/button/button.component';
import { adminDashboardNavigation, providerDashboardNavigation } from '@shared/constants/dashboard';
import { UserRole } from '@shared/models/userRoles';
import { Bell, CircleUserRound, LogOut, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [LucideAngularModule, RouterModule, ButtonComponent],
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {
  private readonly route = inject(Router);
  protected userRole = signal<UserRole>(UserRole.Admin);
  protected readonly icons = { Bell, CircleUserRound, LogOut };
  protected readonly links = computed(() =>
    this.userRole() === UserRole.Admin ? adminDashboardNavigation : providerDashboardNavigation,
  );

  constructor() {
    effect(
      () => {
        const url = this.route.url.replace('/', '');
        const pathsArray = url.split('/');
        const role = pathsArray.at(0) as UserRole;

        this.userRole.set(role);
      },
      { allowSignalWrites: true },
    );
  }
}
