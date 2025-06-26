import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { AuthService } from '@core/services/auth/auth.service';
import { UserService } from '@core/services/user/user.service';
import { ButtonComponent } from '@shared/components/button/button.component';
import { adminDashboardNavigation, providerDashboardNavigation } from '@shared/constants/dashboard';
import { UserProfile } from '@shared/models';
import { UserRole } from '@shared/models/userRoles';
import { Bell, CircleUserRound, LogOut, LucideAngularModule } from 'lucide-angular';
import { filter } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [LucideAngularModule, RouterModule, ButtonComponent],
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {
  private readonly authService = inject(AuthService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);
  private readonly scrollContainerRef = viewChild<ElementRef<HTMLDivElement>>('scrollContainer');
  protected readonly userInfo = signal<UserProfile | null>(null);
  protected userRole = signal<UserRole>(UserRole.Admin);
  protected readonly icons = { Bell, CircleUserRound, LogOut };
  protected readonly links = computed(() =>
    this.userRole() === UserRole.Admin ? adminDashboardNavigation : providerDashboardNavigation,
  );

  constructor() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        this.scrollContainerRef()?.nativeElement.scrollTo({ top: 0, behavior: 'smooth' });

        const url = this.router.url.replace('/', '');
        const pathsArray = url.split('/');
        const role = pathsArray.at(0) as UserRole;

        this.userRole.set(role);
      });

    this.userService.getUserInfo().subscribe((user) => this.userInfo.set(user.data));
  }

  protected handleLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
