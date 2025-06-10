import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideAngularModule, User } from 'lucide-angular';
import { InputComponent } from '@libs/components/input/input.component';
import { ButtonComponent } from '@libs/components/button/button.component';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { userInfo } from '@libs/constants/userProfile';
import { SettingsHeadingComponent } from '@libs/components/settings-heading/settings-heading.component';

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
  protected readonly profileFormControls = {
    fullName: new FormControl(userInfo.fullName, [Validators.required, Validators.minLength(3)]),
    title: new FormControl(userInfo.title, [Validators.required, Validators.minLength(3)]),
    email: new FormControl({ value: userInfo.email, disabled: true }),
    department: new FormControl({ value: userInfo.department, disabled: true }),
    licenseNumber: new FormControl({ value: userInfo.licenseNumber, disabled: true }),
    phoneNumber: new FormControl(userInfo.phoneNumber, [
      Validators.required,
      Validators.pattern(/^\+?[1-9]\d{1,14}$/),
    ]),
    professionalBio: new FormControl(userInfo.professionalBio, [
      Validators.required,
      Validators.minLength(10),
    ]),
  };
  protected readonly profileForm = this.fb.group(this.profileFormControls);

  protected handleCancel(): void {
    const { fullName, title, phoneNumber, email, department, licenseNumber, professionalBio } =
      userInfo;
    this.profileForm.reset({
      fullName,
      title,
      email,
      department,
      licenseNumber,
      phoneNumber,
      professionalBio,
    });
    this.profileForm.markAsPristine();
  }
}
