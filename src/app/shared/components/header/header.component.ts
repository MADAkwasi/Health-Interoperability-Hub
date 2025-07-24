import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectUserProfile } from '@core/store';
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
  private readonly store = inject(Store);
  protected readonly userInfo = this.store.selectSignal(selectUserProfile);
}
