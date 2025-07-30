import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { TabsComponent } from '@shared/components/tabs/tabs.component';
import { TabComponent } from '@shared/components/tab/tab.component';
import { SecuritySettingsComponent } from '@shared/components/security-settings/security-settings.component';
import { ChevronRight, LucideAngularModule } from 'lucide-angular';
import { RouterModule } from '@angular/router';
import { NotificationSettingsComponent } from '@shared/components/notification-settings/notification-settings.component';
import { ProfileSettingsComponent } from '../../components/profile-settings/profile-settings.component';
import { PAGES_SEO_METADATA } from '@shared/constants/seo';
import { SeoService } from '@core/services/seo/seo.service';
import { PageTitles } from '@shared/models/seo';

@Component({
  selector: 'app-account-page',
  standalone: true,
  imports: [
    TabsComponent,
    TabComponent,
    SecuritySettingsComponent,
    NotificationSettingsComponent,
    ProfileSettingsComponent,
    LucideAngularModule,
    RouterModule,
  ],
  templateUrl: './account.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountPageComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly metadata = PAGES_SEO_METADATA.find(
    (page) => page.title === PageTitles.PATIENT_PROFILE,
  );
  protected readonly icons = { ChevronRight };

  ngOnInit(): void {
    const { title, description, url, keywords } = this.metadata!;
    if (this.metadata) {
      this.seo.updateMetaData({
        title,
        description,
        url,
        keywords,
      });
    } else {
      this.seo.updateMetaData({
        title: PageTitles.PATIENT_PROFILE,
        description: 'Manage your account settings and profile information.',
        url: window.location.href,
        keywords: 'account, settings, profile',
      });
    }
  }
}
