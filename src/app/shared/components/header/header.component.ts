import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  inject,
  OnInit,
  signal,
  viewChild,
} from '@angular/core';
import { Store } from '@ngrx/store';
import { loadUserProfile, selectUserProfile } from '@core/store';
import {
  Bell,
  CircleHelp,
  CircleUserRound,
  LogOut,
  LucideAngularModule,
  UserRound,
} from 'lucide-angular';
import { ButtonComponent } from '../button/button.component';
import { Router } from '@angular/router';
import { AuthService } from '@core/services/auth/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LucideAngularModule, ButtonComponent],
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);
  protected readonly icons = { CircleUserRound, Bell, CircleHelp, LogOut, UserRound };
  protected readonly userInfo = this.store.selectSignal(selectUserProfile);
  protected readonly isMenuOpen = signal(false);
  protected readonly menuRef = viewChild.required<ElementRef>('menu');

  ngOnInit(): void {
    this.store.dispatch(loadUserProfile());
  }

  @HostListener('document:click', ['$event'])
  public onDocumentClick(event: MouseEvent): void {
    if (!this.isMenuOpen()) return;
    const clickedInside = this.menuRef()?.nativeElement.contains(event.target);
    if (!clickedInside) this.isMenuOpen.set(false);
  }

  protected toggleMenu(): void {
    setTimeout(() => {
      this.isMenuOpen.update((prev) => !prev);
    });
  }

  protected handleProfileNavigate(): void {
    this.router.navigate(['/patient/account']);
    this.isMenuOpen.set(false);
  }

  protected handleLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
    this.isMenuOpen.set(false);
  }
}
