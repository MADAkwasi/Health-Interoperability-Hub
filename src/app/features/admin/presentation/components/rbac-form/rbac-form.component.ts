import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SlideToggleComponent } from '@shared/components/slide-toggle/slide-toggle.component';
import { ButtonComponent, InputComponent } from '@shared/components';
import { SettingsHeadingComponent } from '@shared/components/settings-heading/settings-heading.component';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { checkFieldErrors } from '@shared/utils/helpers/errorHandlers';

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
export class RBACFormComponent {
  private readonly fb = inject(FormBuilder);
  protected readonly checkFieldErrors = checkFieldErrors;
  protected readonly rbacForm = this.fb.group({
    passwordExpiry: this.fb.control(90, [Validators.pattern(/^\d+$/)]),
    lockoutThreshold: this.fb.control(5, [Validators.pattern(/^\d+$/)]),
    enableAfterFailedAttempts: this.fb.control(false),
  });

  protected handleReset(): void {
    this.rbacForm.reset({
      passwordExpiry: 90,
      lockoutThreshold: 5,
      enableAfterFailedAttempts: false,
    });
  }
}
