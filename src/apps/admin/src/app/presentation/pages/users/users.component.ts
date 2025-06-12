import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TabComponent } from '@libs/components/tab/tab.component';
import { TabsComponent } from '@libs/components/tabs/tabs.component';
import { UsersTabComponent } from '../../components/users-tab/users-tab.component';

@Component({
  selector: 'app-users-page',
  standalone: true,
  imports: [TabsComponent, TabComponent, UsersTabComponent],
  templateUrl: './users.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersPageComponent {}
