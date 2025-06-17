import { ChangeDetectionStrategy, Component, computed, Signal, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonComponent } from '@shared/components/button/button.component';
import { adminDashboardNavigation, providerDashboardNavigation } from '@shared/constants/dashboard';
import { Bell, CircleUserRound, LogOut, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [LucideAngularModule, RouterModule, ButtonComponent],
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {
  protected userRole: Signal<'admin' | 'provider'> = signal('admin');
  protected readonly icons = { Bell, CircleUserRound, LogOut };
  protected readonly links = computed(() =>
    this.userRole() === 'admin' ? adminDashboardNavigation : providerDashboardNavigation,
  );
}
