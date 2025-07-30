import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';

import { SlideToggleComponent } from '@shared/components/slide-toggle/slide-toggle.component';
import { ButtonComponent, InputComponent } from '@shared/components';
import { SettingsHeadingComponent } from '@shared/components/settings-heading/settings-heading.component';
import { checkFieldErrors } from '@shared/utils/helpers/errorHandlers';
import { AdminService } from '@core/services/admin/admin.service';
import { ToastService } from '@core/services/toast/toast.service';
import { toastNotifications } from '@shared/constants/toast';
import { RbacForm } from '@shared/models/admin';

@Component({
  selector: 'app-rbac-form',
  standalone: true,
  imports: [
    SlideToggleComponent,
    ButtonComponent,
    InputComponent,
    SettingsHeadingComponent,
    ReactiveFormsModule,
  ],
  templateUrl: './rbac-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RBACFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly adminService = inject(AdminService);
  private readonly toast = inject(ToastService);

  protected readonly checkFieldErrors = checkFieldErrors;

  protected readonly rbacForm = this.fb.group({
    passwordExpiry: this.fb.control<number | null>(null, [Validators.pattern(/^\d+$/)]),
    lockoutThreshold: this.fb.control<number | null>(null, [Validators.pattern(/^\d+$/)]),
    enableAfterFailedAttempts: this.fb.control(false),
  });

  protected readonly isFetchingPolicies = signal(false);
  protected readonly isUpdatingPolicies = signal(false);
  protected readonly defaultValues = signal<RbacForm>({
    passwordExpiry: null,
    lockoutThreshold: null,
    enableAfterFailedAttempts: false,
  });

  ngOnInit(): void {
    this.fetchAuthenticationPolicies();
  }

  protected handleReset(): void {
    this.rbacForm.reset(this.defaultValues());
  }

  protected onSubmit(): void {
    if (this.rbacForm.invalid) return;

    this.isUpdatingPolicies.set(true);
    const value = this.mapFormToPayload();

    this.adminService
      .updateAuthenticationPolicies(value)
      .pipe(finalize(() => this.isUpdatingPolicies.set(false)))
      .subscribe({
        next: (res) => this.applyPolicyValues(res),
        error: () => this.showToast('update', 'authPolicyUpdateFailure'),
      });
  }

  private fetchAuthenticationPolicies(): void {
    this.isFetchingPolicies.set(true);
    this.adminService
      .getAuthenticationPolicies()
      .pipe(finalize(() => this.isFetchingPolicies.set(false)))
      .subscribe({
        next: (res) => this.applyPolicyValues(res.data),
        error: () => this.showToast('fetch', 'authPolicyFetchFailure'),
      });
  }

  private applyPolicyValues(data: {
    passwordExpiryDays: number;
    lockoutThreshold: number;
    accountLockoutEnabled: boolean;
  }): void {
    const patch = {
      passwordExpiry: data.passwordExpiryDays,
      lockoutThreshold: data.lockoutThreshold,
      enableAfterFailedAttempts: data.accountLockoutEnabled,
    };

    this.rbacForm.patchValue(patch);
    this.defaultValues.set(patch);
  }

  private mapFormToPayload(): {
    passwordExpiryDays: number;
    lockoutThreshold: number;
    accountLockoutEnabled: boolean;
  } {
    const { passwordExpiry, lockoutThreshold, enableAfterFailedAttempts } = this.rbacForm.controls;

    return {
      passwordExpiryDays: passwordExpiry.value!,
      lockoutThreshold: lockoutThreshold.value!,
      accountLockoutEnabled: enableAfterFailedAttempts.value!,
    };
  }

  private showToast(
    operation: 'fetch' | 'update',
    messageKey: keyof typeof toastNotifications.messages,
  ): void {
    const { faildOperations, messages, status } = toastNotifications;
    this.toast.show(faildOperations[operation], status.error, messages[messageKey]);
  }
}
