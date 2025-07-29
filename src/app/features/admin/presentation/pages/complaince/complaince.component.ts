import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { finalize } from 'rxjs';

import { SettingsHeadingComponent } from '@shared/components/settings-heading/settings-heading.component';
import { InputComponent } from '@shared/components';
import { regulations } from '@shared/constants/complaince';
import { toastNotifications } from '@shared/constants/toast';

import { AdminService } from '@core/services/admin/admin.service';
import { ToastService } from '@core/services/toast/toast.service';
import { SeoService } from '@core/services/seo/seo.service';
import { PAGES_SEO_METADATA } from '@shared/constants/seo';

@Component({
  selector: 'app-complaince-page',
  standalone: true,
  imports: [CommonModule, SettingsHeadingComponent, InputComponent],
  templateUrl: './complaince.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComplaincePageComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly metadata = PAGES_SEO_METADATA.find(
    (page) => page.title === 'Compliance - Admin',
  );
  private readonly adminService = inject(AdminService);
  private readonly toast = inject(ToastService);

  protected readonly regulations = regulations;
  protected readonly accessExpiration = new FormControl<number | null>(null, [
    Validators.pattern(/^\d+$/),
  ]);

  protected readonly defaultValue = signal<number | null>(null);
  protected readonly isFetchingSettings = signal(false);
  protected readonly isUpdatingSettings = signal(false);

  ngOnInit(): void {
    this.fetchComplianceSettings();
  }

  private fetchComplianceSettings(): void {
    const { faildOperations, messages, status } = toastNotifications;

    this.isFetchingSettings.set(true);
    this.adminService
      .getComplianceSettings()
      .pipe(finalize(() => this.isFetchingSettings.set(false)))
      .subscribe({
        next: (res) => {
          this.accessExpiration.setValue(res.accessExpirationInMonths);
          this.defaultValue.set(res.accessExpirationInMonths);
        },
        error: () =>
          this.toast.show(faildOperations.fetch, status.error, messages.complainceFetchFailure),
      });

    const { title, description, keywords, url } = this.metadata!;

    this.seo.updateMetaData({
      title,
      description,
      url,
      keywords,
    });
  }

  protected handleSettingsUpdate(): void {
    const newValue = this.accessExpiration.value;
    const oldValue = this.defaultValue();

    if (!newValue || this.accessExpiration.invalid || newValue === oldValue) return;

    const { faildOperations, messages, status } = toastNotifications;

    this.isUpdatingSettings.set(true);
    this.adminService
      .updateComplianceSettings(newValue)
      .pipe(finalize(() => this.isUpdatingSettings.set(false)))
      .subscribe({
        next: (res) => this.accessExpiration.setValue(res.accessExpirationInMonths),
        error: () => this.toast.show(faildOperations.update, status.error, messages.retry),
      });
  }
}
