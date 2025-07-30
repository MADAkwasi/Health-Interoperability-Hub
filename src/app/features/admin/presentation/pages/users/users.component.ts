import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { TabComponent } from '@shared/components/tab/tab.component';
import { TabsComponent } from '@shared/components/tabs/tabs.component';
import { UsersTabComponent } from '../../components/users-tab/users-tab.component';
import { RolesTabComponent } from '../../components/roles-tab/roles-tab.component';
import { SeoService } from '@core/services/seo/seo.service';
import { PAGES_SEO_METADATA } from '@shared/constants/seo';
import { PageTitles } from '@shared/models/seo';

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
    (page) => page.title === PageTitles.USER_ROLE_MANAGEMENT_ADMIN,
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
        title: PageTitles.USER_ROLE_MANAGEMENT_ADMIN,
        description: 'Manage users and roles in the admin panel.',
        url: window.location.href,
        keywords: 'users, roles, admin',
      });
    }
  }
}
