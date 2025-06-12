import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TabsComponent } from '@libs/components/tabs/tabs.component';
import { TabComponent } from '@libs/components/tab/tab.component';
import { SecuritySettingsComponent } from '@libs/components/security-settings/security-settings.component';
import { NotificationSettingsComponent } from '../../../../../../provider/src/app/presentation/components/notification-settings/notification-settings.component';
import { ChevronRight, LucideAngularModule } from 'lucide-angular';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-account-page',
  standalone: true,
  imports: [
    TabsComponent,
    TabComponent,
    SecuritySettingsComponent,
    NotificationSettingsComponent,
    LucideAngularModule,
    RouterModule,
  ],
  templateUrl: './account.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountPageComponent {
  protected readonly icons = { ChevronRight };
}
