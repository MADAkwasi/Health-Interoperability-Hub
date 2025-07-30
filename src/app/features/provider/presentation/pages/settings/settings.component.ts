import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { TabsComponent } from '@shared/components/tabs/tabs.component';
import { TabComponent } from '@shared/components/tab/tab.component';
import { ProfileSettingsComponent } from '../../components/profile-settings/profile-settings.component';
import { SecuritySettingsComponent } from '@shared/components/security-settings/security-settings.component';
import { NotificationSettingsComponent } from '@shared/components/notification-settings/notification-settings.component';
import { SeoService } from '@core/services/seo/seo.service';
import { PAGES_SEO_METADATA } from '@shared/constants/seo';

@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [
    TabsComponent,
    TabComponent,
    ProfileSettingsComponent,
    SecuritySettingsComponent,
    NotificationSettingsComponent,
  ],
  templateUrl: './settings.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsPageComponent implements OnInit {
  private readonly seo = inject(SeoService);
  protected readonly metadata = PAGES_SEO_METADATA.find(
    (page) => page.title === 'Provider Profile Settings',
  );

  ngOnInit(): void {
    const { title, description, url, keywords } = this.metadata!;

    this.seo.updateMetaData({
      title,
      description,
      url,
      keywords,
    });
  }
}
