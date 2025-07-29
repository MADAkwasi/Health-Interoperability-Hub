import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { SeoService } from '@core/services/seo/seo.service';
import { PAGES_SEO_METADATA } from '@shared/constants/seo';
import { TabComponent } from '@shared/components/tab/tab.component';
import { TabsComponent } from '@shared/components/tabs/tabs.component';
import { EmergencyAccessComponent } from '../../components/emergency-access/emergency-access.component';
import { ManageConsentComponent } from '../../components/manage-consent/manage-consent.component';

@Component({
  selector: 'app-sharing-page',
  standalone: true,
  imports: [
    CommonModule,
    TabComponent,
    TabsComponent,
    EmergencyAccessComponent,
    ManageConsentComponent,
  ],
  templateUrl: './sharing.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SharingPageComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly metadata = PAGES_SEO_METADATA.find((page) => page.title === 'Sharing - Patient');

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
