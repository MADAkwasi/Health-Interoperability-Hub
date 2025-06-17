import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideAngularModule, User } from 'lucide-angular';
import { InputComponent } from '@shared/components/input/input.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { providerInfo } from '@shared/constants/userProfile';
import { SettingsHeadingComponent } from '@shared/components/settings-heading/settings-heading.component';
import { checkFieldErrors } from '@shared/utils/helpers/errorHandlers';

@Component({
  selector: 'app-profile-settings',
  standalone: true,
  imports: [
    LucideAngularModule,
    InputComponent,
    ButtonComponent,
    ReactiveFormsModule,
    SettingsHeadingComponent,
  ],
  templateUrl: './profile-settings.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileSettingsComponent {
  private readonly fb = inject(FormBuilder);
  protected readonly icons = { User };
  protected readonly checkFieldErrors = checkFieldErrors;
  protected readonly profileFormControls = {
    fullName: new FormControl(providerInfo.fullName, [
      Validators.required,
      Validators.minLength(3),
    ]),
    title: new FormControl(providerInfo.title, [Validators.required, Validators.minLength(3)]),
    email: new FormControl({ value: providerInfo.email, disabled: true }),
    department: new FormControl({ value: providerInfo.department, disabled: true }),
    licenseNumber: new FormControl({ value: providerInfo.licenseNumber, disabled: true }),
    phoneNumber: new FormControl(providerInfo.phoneNumber, [
      Validators.required,
      Validators.pattern(/^\+?[1-9]\d{1,14}$/),
    ]),
    professionalBio: new FormControl(providerInfo.professionalBio, [
      Validators.required,
      Validators.minLength(10),
    ]),
  };
  protected readonly profileForm = this.fb.group(this.profileFormControls);

  protected handleCancel(): void {
    const { fullName, title, phoneNumber, email, department, licenseNumber, professionalBio } =
      providerInfo;
    this.profileForm.reset({
      fullName,
      title,
      email,
      department,
      licenseNumber,
      phoneNumber,
      professionalBio,
    });
  }
}
