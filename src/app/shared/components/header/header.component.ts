import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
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
export class HeaderComponent implements OnInit {
  protected readonly icons = { CircleUserRound, Bell };
  private readonly userService = inject(UserService);
  protected readonly userInfo = signal<UserProfile | null>(null);

  ngOnInit(): void {
    this.userService.getUserInfo().subscribe((user) => this.userInfo.set(user.data));
  }
}
