import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  OnInit,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl } from '@angular/forms';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { AuthService } from '@core/services/auth/auth.service';
import { UserService } from '@core/services/user/user.service';
import { Store } from '@ngrx/store';
import { clearUserProfile } from '@core/store';
import { InputComponent } from '@shared/components';
import { ButtonComponent } from '@shared/components/button/button.component';
import {
  adminDashboardNavigation,
  patientHelpSupportNavigation,
  providerDashboardNavigation,
  providerHelpSupportNavigation,
} from '@shared/constants/dashboard';
import { endpoints } from '@shared/constants/endpoints';
import { UserProfile } from '@shared/models';
import { DashboardNavigation } from '@shared/models/dashboard';
import { UserRole } from '@shared/models/userRoles';
import { getInitials } from '@shared/utils/helpers/formatting';
import {
  Bell,
  ChevronDown,
  ChevronLeft,
  CircleHelp,
  CircleUserRound,
  LogOut,
  LucideAngularModule,
  Menu,
  Search,
} from 'lucide-angular';
import { filter } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [LucideAngularModule, RouterModule, ButtonComponent, InputComponent, CommonModule],
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly authService = inject(AuthService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);
  private readonly endpoints = endpoints.pages;
  private readonly scrollContainerRef = viewChild<ElementRef<HTMLDivElement>>('scrollContainer');
  protected readonly getInitials = getInitials;
  protected readonly userInfo = signal<UserProfile | null>(null);
  protected userRole = signal<UserRole | null>(null);
  protected readonly icons = {
    Bell,
    CircleUserRound,
    LogOut,
    Search,
    ChevronLeft,
    ChevronDown,
    Menu,
    CircleHelp,
  };
  protected readonly currentUrl = signal<string[]>([]);
  protected readonly initials = computed(() => {
    const user = this.userInfo();
    if (!user?.firstName?.trim() || !user?.lastName?.trim()) {
      return ''; // Return empty string or a fallback (e.g., 'N/A') instead of throwing
    }
    return getInitials(user.firstName, user.lastName);
  });

  protected readonly links = computed(() => {
    if (this.currentUrl()[1] === 'help')
      return this.userRole() === UserRole.Patient
        ? patientHelpSupportNavigation
        : providerHelpSupportNavigation;
    else
      return this.userRole() === UserRole.Admin
        ? adminDashboardNavigation
        : providerDashboardNavigation;
  });

  protected readonly searchKeyword = new FormControl('');

  constructor() {
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      const segments = this.router.url.split('/');
      this.currentUrl.set(segments);
    });
  }

  ngOnInit(): void {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() =>
        this.scrollContainerRef()?.nativeElement.scrollTo({ top: 0, behavior: 'smooth' }),
      );

    this.userService.getUserInfo().subscribe((user) => this.userInfo.set(user.data));
    this.userRole.set(this.authService.getUserRole());
  }

  protected handleLogout(): void {
    this.authService.logout().subscribe();
    this.router.navigate([this.endpoints.login]);
    this.store.dispatch(clearUserProfile());
  }

  protected handleSupportNaviagte(): void {
    this.router.navigate([this.endpoints.support]);
  }

  protected isAnyChildRouteActive(childRoutes: string[]): boolean {
    return childRoutes.some((route) =>
      this.router.isActive(route, {
        paths: 'exact',
        queryParams: 'exact',
        fragment: 'ignored',
        matrixParams: 'ignored',
      }),
    );
  }

  protected getChildRoutes(link: DashboardNavigation): string[] {
    return (link.children ?? []).map((c) => c.route ?? '');
  }
}
