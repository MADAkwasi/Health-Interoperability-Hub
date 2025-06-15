import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideAngularModule, User } from 'lucide-angular';
import { InputComponent } from '@libs/components/input/input.component';
import { ButtonComponent } from '@libs/components/button/button.component';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { patientInfo } from '@libs/constants/userProfile';
import { SettingsHeadingComponent } from '@libs/components/settings-heading/settings-heading.component';
import { DatePickerComponent } from '../../../../../../../libs/components/datepicker/datepicker.component';
import { formatDate } from '@libs/utils/helpers/dates';
import { checkFieldErrors } from '@libs/utils/helpers/errorHandlers';

@Component({
  selector: 'app-profile-settings',
  standalone: true,
  imports: [
    LucideAngularModule,
    InputComponent,
    ButtonComponent,
    ReactiveFormsModule,
    SettingsHeadingComponent,
    DatePickerComponent,
  ],
  templateUrl: './profile-settings.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileSettingsComponent {
  private readonly fb = inject(FormBuilder);
  protected readonly icons = { User };
  protected readonly checkFieldErrors = checkFieldErrors;
  protected readonly profileFormControls = {
    firstName: new FormControl(patientInfo.firstName, [
      Validators.required,
      Validators.minLength(3),
    ]),
    lastName: new FormControl(patientInfo.lastName, [Validators.required, Validators.minLength(3)]),
    dateOfBirth: new FormControl(formatDate(patientInfo.dateOfBirth)),
    gender: new FormControl(patientInfo.gender),
    emailAddress: new FormControl({ value: patientInfo.emailAddress, disabled: true }),
    phoneNumber: new FormControl(patientInfo.phoneNumber, [
      Validators.required,
      Validators.pattern(/^\+?[1-9]\d{1,14}$/),
    ]),
    homeAddress: new FormControl(patientInfo.homeAddress, [
      Validators.required,
      Validators.minLength(3),
    ]),
  };
  protected readonly profileForm = this.fb.group(this.profileFormControls);

  protected handleCancel(): void {
    const { firstName, lastName, dateOfBirth, gender, emailAddress, phoneNumber, homeAddress } =
      patientInfo;
    this.profileForm.reset({
      firstName,
      lastName,
      dateOfBirth: formatDate(dateOfBirth),
      gender,
      emailAddress,
      homeAddress,
      phoneNumber,
    });
  }
}
