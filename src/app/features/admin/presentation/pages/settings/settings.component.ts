import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { SettingsHeadingComponent } from '@shared/components/settings-heading/settings-heading.component';
import { RBACFormComponent } from '../../components/rbac-form/rbac-form.component';
import { DeIdentificationFormComponent } from '../../components/de-identification-form/de-identification-form.component';
import { SeoService } from '@core/services/seo/seo.service';
import { PAGES_SEO_METADATA } from '@shared/constants/seo';
import { PageTitles } from '@shared/models/seo';

@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [SettingsHeadingComponent, RBACFormComponent, DeIdentificationFormComponent],
  templateUrl: './settings.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsPageComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly metadata = PAGES_SEO_METADATA.find(
    (page) => page.title === PageTitles.SETTINGS_ADMIN,
  );

  ngOnInit(): void {
    const { title, description, keywords, url } = this.metadata!;
    if (this.metadata) {
      this.seo.updateMetaData({
        title,
        description,
        url,
        keywords,
      });
    } else {
      this.seo.updateMetaData({
        title: PageTitles.SETTINGS_ADMIN,
        description: 'Manage system settings for the admin panel.',
        url: window.location.href,
        keywords: 'settings, admin, system',
      });
    }
  }
}
