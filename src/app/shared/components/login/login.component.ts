import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { LoginFormComponent } from '../login-form/login-form.component';
import { TabComponent } from '../tab/tab.component';
import { ForgotPasswordComponent } from '../forgot-password/forgot-password.component';
import { TabsComponent } from '../tabs/tabs.component';
import { AuthComponent } from '../auth/auth.component';
import { SeoService } from '@core/services/seo/seo.service';
import { PAGES_SEO_METADATA } from '@shared/constants/seo';

@Component({
  selector: 'app-login-page',
  standalone: true,
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LoginFormComponent,
    TabComponent,
    ForgotPasswordComponent,
    TabsComponent,
    AuthComponent,
  ],
})
export class LoginPageComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly metadata = PAGES_SEO_METADATA.find(
    (page) => page.title === 'Login - Health Interoperability Hub',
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
