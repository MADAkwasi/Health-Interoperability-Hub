import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { loadUserProfile, selectUserProfile } from '@core/store';
import { Bell, CircleHelp, CircleUserRound, LucideAngularModule } from 'lucide-angular';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LucideAngularModule, ButtonComponent],
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent implements OnInit {
  protected readonly icons = { CircleUserRound, Bell, CircleHelp };
  private readonly store = inject(Store);
  protected readonly userInfo = this.store.selectSignal(selectUserProfile);

  ngOnInit(): void {
    this.store.dispatch(loadUserProfile());
  }
}
