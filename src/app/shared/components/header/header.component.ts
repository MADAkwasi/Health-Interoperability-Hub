import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { UserService } from '@core/services/user/user.service';
import { UserProfile } from '@shared/models';
import { Bell, CircleUserRound, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  protected readonly icons = { CircleUserRound, Bell };
  private readonly userService = inject(UserService);
  protected readonly userInfo = signal<UserProfile | null>(null);

  constructor() {
    this.userService.getUserInfo().subscribe((user) => this.userInfo.set(user.data));
  }
}
