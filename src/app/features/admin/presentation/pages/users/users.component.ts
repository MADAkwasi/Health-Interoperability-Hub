import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { TabComponent } from '@shared/components/tab/tab.component';
import { TabsComponent } from '@shared/components/tabs/tabs.component';
import { UsersTabComponent } from '../../components/users-tab/users-tab.component';
import { RolesTabComponent } from '../../components/roles-tab/roles-tab.component';
import { SeoService } from '@core/services/seo/seo.service';
import { PAGES_SEO_METADATA } from '@shared/constants/seo';

@Component({
  selector: 'app-users-page',
  standalone: true,
  imports: [TabsComponent, TabComponent, UsersTabComponent, RolesTabComponent],
  templateUrl: './users.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersPageComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly metadata = PAGES_SEO_METADATA.find(
    (page) => page.title === 'User & Role Management - Admin',
  );

  ngOnInit(): void {
    const { title, description, keywords, url } = this.metadata!;

    this.seo.updateMetaData({
      title,
      description,
      url,
      keywords,
    });
  }
}
