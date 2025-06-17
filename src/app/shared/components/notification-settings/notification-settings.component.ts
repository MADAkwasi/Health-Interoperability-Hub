import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule } from '@angular/forms';
import { LucideAngularModule, Bell } from 'lucide-angular';

import { SlideToggleComponent } from '../slide-toggle/slide-toggle.component';
import { ButtonComponent } from '../button/button.component';
import { SettingsHeadingComponent } from '../settings-heading/settings-heading.component';
import {
  providerSettings,
  patientSettings,
  providersDefault,
  patientDefault,
} from '@shared/constants/notifications';
import { UserRole } from '@shared/models/userRoles';

@Component({
  selector: 'app-notification-settings',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideAngularModule,
    SlideToggleComponent,
    ButtonComponent,
    ReactiveFormsModule,
    SettingsHeadingComponent,
    ReactiveFormsModule,
  ],
  templateUrl: './notification-settings.component.html',
})
export class NotificationSettingsComponent {
  private readonly fb = inject(FormBuilder);
  protected readonly icons = { Bell };
  public readonly userRole = input.required<UserRole>();
  protected readonly role = UserRole;

  protected readonly formControls = computed(() => {
    return this.userRole() === this.role.Provider
      ? {
          notifyByEmail: new FormControl(true),
          notifyByInAppMessage: new FormControl(false),
          notifyBySMS: new FormControl(false),
          appointmentAlerts: new FormControl(true),
          patientMessages: new FormControl(true),
          systemUpdates: new FormControl(false),
        }
      : {
          notifyByEmailAppointments: new FormControl(true),
          notifyEmailLabResults: new FormControl(true),
          notifyByEmailRefills: new FormControl(true),
          notifyByEmailPrescriptionReady: new FormControl(true),
          notifyByEmailAccountActivities: new FormControl(true),
          notifyBySMSAppointments: new FormControl(false),
          notifyBySMSRefills: new FormControl(false),
          notifyBySMSPrescriptionReady: new FormControl(false),
        };
  });

  protected readonly settingsOptions = computed(() =>
    this.userRole() === this.role.Provider ? providerSettings : patientSettings,
  );

  protected readonly notificationForm = computed(() => this.fb.group(this.formControls()));

  protected readonly formEntries = computed(() => Object.entries(this.formControls()));

  protected readonly firstSet = computed(() =>
    this.userRole() === this.role.Provider
      ? this.formEntries().slice(0, 3)
      : this.formEntries().slice(0, 5),
  );

  protected readonly secondSet = computed(() =>
    this.userRole() === this.role.Provider
      ? this.formEntries().slice(3)
      : this.formEntries().slice(5),
  );

  protected handleCancel(): void {
    if (this.userRole() === this.role.Provider) this.notificationForm().reset(providersDefault);
    else this.notificationForm().reset(patientDefault);
  }
}
