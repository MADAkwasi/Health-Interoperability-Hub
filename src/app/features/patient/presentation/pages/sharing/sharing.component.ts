import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TabComponent } from '@shared/components/tab/tab.component';
import { TabsComponent } from '@shared/components/tabs/tabs.component';
import { AccessHistoryComponent } from '../../components/access-history/access-history.component';
import { EmergencyAccessComponent } from '../../components/emergency-access/emergency-access.component';
import { ManageConsentComponent } from '../../components/manage-consent/manage-consent.component';

@Component({
  selector: 'app-sharing-page',
  standalone: true,
  imports: [
    CommonModule,
    TabComponent,
    TabsComponent,
    AccessHistoryComponent,
    EmergencyAccessComponent,
    ManageConsentComponent,
  ],
  templateUrl: './sharing.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SharingPageComponent {}
