import { Component, inject, signal } from '@angular/core';
import { SlideToggleComponent } from '@shared/components/slide-toggle/slide-toggle.component';
import {
  ButtonComponent,
  CheckboxComponent,
  InputComponent,
  SelectInputComponent,
} from '@shared/components';
import { LucideAngularModule, X } from 'lucide-angular';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActionType } from '@shared/models/sharing-table';
import { gender, roles } from '@shared/constants/patientSharing';
import { EmergencyInformationService } from '@core/services/emmergency-info/emmergency-information.service';
import { EmergencyAccess, EmergencyAccessSettings } from '@shared/models/emmergencyAccess';
import { ToastService } from '@core/services/toast/toast.service';
import { toastNotifications } from '@shared/constants/toast';
import { checkFieldErrors } from '@shared/utils/helpers/errorHandlers';
import { ThemedLoaderComponent } from '@shared/components/themed-loader/themed-loader.component';

@Component({
  selector: 'app-emergency-access',
  standalone: true,
  imports: [
    SlideToggleComponent,
    CheckboxComponent,
    ButtonComponent,
    LucideAngularModule,
    InputComponent,
    ReactiveFormsModule,
    SelectInputComponent,
    ThemedLoaderComponent,
  ],
  templateUrl: './emergency-access.component.html',
})
export class EmergencyAccessComponent {
  private readonly emergencyAccessService = inject(EmergencyInformationService);
  private readonly toast = inject(ToastService);

  protected readonly EmergencyContactForm!: FormGroup;
  protected readonly EmergencyAccessForm!: FormGroup;

  public readonly isModalOpen = signal(false);
  protected emergencyContacts = signal<EmergencyAccess[]>([]);
  protected actionType = signal<ActionType>('CREATE');
  protected selectedContactId = signal<number | null>(null);
  protected readonly isUpdating = signal<boolean>(false);
  protected readonly loadingEmergencyContacts = signal<boolean>(false);
  protected readonly loadingEmergencySettings = signal<boolean>(false);

  public readonly closeIcon = X;
  protected readonly genderOptions = gender;
  protected readonly roleOptions = roles;
  protected readonly checkFieldErrors = checkFieldErrors;

  constructor() {
    this.EmergencyAccessForm = new FormGroup({
      emergencyAccessEnabled: new FormControl(false),
      includeContactInfo: new FormControl(false),
      includeMedicalHistory: new FormControl(false),
      includeAllergies: new FormControl(false),
      includeMedications: new FormControl(false),
    });

    this.EmergencyContactForm = new FormGroup({
      firstName: new FormControl('', Validators.required),
      lastName: new FormControl('', Validators.required),
      emailAddress: new FormControl('', [Validators.required, Validators.email]),
      phoneNumber: new FormControl('', Validators.required),
      role: new FormControl('', Validators.required),
      gender: new FormControl('', Validators.required),
      homeAddress: new FormControl('', Validators.required),
    });

    this.getEmergencyAccess();
    this.getEmergencyAccessSettings();
  }

  protected get firstName() {
    return this.EmergencyContactForm.get('firstName') as FormControl;
  }
  protected get lastName() {
    return this.EmergencyContactForm.get('lastName') as FormControl;
  }
  protected get emailAddress() {
    return this.EmergencyContactForm.get('emailAddress') as FormControl;
  }
  protected get phoneNumber() {
    return this.EmergencyContactForm.get('phoneNumber') as FormControl;
  }
  protected get role() {
    return this.EmergencyContactForm.get('role') as FormControl;
  }
  protected get gender() {
    return this.EmergencyContactForm.get('gender') as FormControl;
  }
  protected get homeAddress() {
    return this.EmergencyContactForm.get('homeAddress') as FormControl;
  }

  protected get emergencyAccessEnabled() {
    return this.EmergencyAccessForm.get('emergencyAccessEnabled') as FormControl;
  }
  protected get includeContactInfo() {
    return this.EmergencyAccessForm.get('includeContactInfo') as FormControl;
  }
  protected get includeMedicalHistory() {
    return this.EmergencyAccessForm.get('includeMedicalHistory') as FormControl;
  }
  protected get includeMedications() {
    return this.EmergencyAccessForm.get('includeMedications') as FormControl;
  }
  protected get includeAllergies() {
    return this.EmergencyAccessForm.get('includeAllergies') as FormControl;
  }

  protected toggleCreate() {
    this.isModalOpen.set(true);
    this.actionType.set('CREATE');
    this.selectedContactId.set(null);
    this.EmergencyContactForm.reset();
  }

  protected toggleUpdate(contact: EmergencyAccess) {
    this.isModalOpen.set(true);
    this.actionType.set('UPDATE');
    this.selectedContactId.set(contact.id ?? null);
    this.EmergencyContactForm.patchValue({
      firstName: contact.firstName,
      lastName: contact.lastName,
      emailAddress: contact.emailAddress,
      phoneNumber: contact.phoneNumber,
      role: contact.role,
      gender: contact.gender,
      homeAddress: contact.homeAddress,
    });
  }

  protected toggleModal() {
    this.isModalOpen.set(false);
    this.EmergencyContactForm.reset();
    this.selectedContactId.set(null);
  }

  private createEmergencyContact(data: EmergencyAccess) {
    if (this.EmergencyContactForm.invalid) {
      this.toast.show(
        toastNotifications.operations.fail,
        toastNotifications.status.error,
        'Fill all required fields',
      );
      this.EmergencyContactForm.markAllAsTouched();
      return;
    }
    this.isUpdating.set(true);
    this.emergencyAccessService.createEmergencyInfo(data).subscribe({
      next: () => {
        this.isModalOpen.set(false);
        this.EmergencyContactForm.reset();
        this.emergencyContacts.update((contacts) => [...contacts, data]);
        this.toast.show(
          toastNotifications.operations.create,
          toastNotifications.status.success,
          toastNotifications.messages.recordCreated,
        );
        this.isUpdating.set(false);
      },
      error: (error) => {
        this.toast.show(
          toastNotifications.operations.fail,
          toastNotifications.status.error,
          error.error?.message ?? toastNotifications.messages.failsToload,
        );
        this.isUpdating.set(false);
      },
    });
  }

  private updateEmergencyContact(data: EmergencyAccess) {
    if (this.EmergencyContactForm.invalid) {
      this.EmergencyContactForm.markAllAsTouched();
      this.toast.show(
        toastNotifications.operations.fail,
        toastNotifications.status.error,
        'Fill all required fields',
      );
      return;
    }
    const contactId = this.selectedContactId();
    if (!contactId) {
      this.toast.show(
        toastNotifications.operations.fail,
        toastNotifications.status.error,
        'No contact selected for update',
      );
      return;
    }
    this.isUpdating.set(true);
    this.emergencyAccessService.updateEmergencyInfo(contactId, data).subscribe({
      next: (response) => {
        this.isModalOpen.set(false);
        this.EmergencyContactForm.reset();
        this.selectedContactId.set(null);
        this.emergencyContacts.update((contacts) =>
          contacts.map((contact) => (contact.id === contactId ? { ...contact, data } : contact)),
        );
        this.getEmergencyAccess();
        this.toast.show(
          toastNotifications.operations.update,
          toastNotifications.status.success,
          response.message ?? toastNotifications.messages.recordUpdated,
        );
        this.isUpdating.set(false);
      },
      error: (error) => {
        this.isModalOpen.set(false);
        this.toast.show(
          toastNotifications.operations.fail,
          toastNotifications.status.error,
          error.error?.message ?? toastNotifications.messages.failsToload,
        );
        this.isUpdating.set(false);
      },
    });
  }

  private getEmergencyAccess() {
    this.loadingEmergencyContacts.set(true);
    this.emergencyAccessService.getEmergencyAccess().subscribe({
      next: (response) => {
        this.emergencyContacts.set(Array.isArray(response.data) ? response.data : [response.data]);
        this.loadingEmergencyContacts.set(false);
      },
      error: (error) => {
        this.toast.show(
          toastNotifications.operations.fail,
          toastNotifications.status.error,
          error.error?.message ?? toastNotifications.messages.failsToload,
        );
        this.loadingEmergencyContacts.set(false);
      },
    });
  }

  private getEmergencyAccessSettings() {
    this.loadingEmergencySettings.set(true);
    this.emergencyAccessService.getEmergencyAccessSettings().subscribe({
      next: (response) => {
        this.loadingEmergencySettings.set(false);
        this.EmergencyAccessForm.patchValue({
          emergencyAccessEnabled: response.data.emergencyAccessEnabled,
          includeContactInfo: response.data.includeContactInfo,
          includeMedicalHistory: response.data.includeMedicalHistory,
          includeMedications: response.data.includeMedications,
          includeAllergies: response.data.includeAllergies,
        });
      },
      error: (error) => {
        this.loadingEmergencySettings.set(false);
        this.toast.show(
          toastNotifications.operations.fail,
          toastNotifications.status.error,
          error.error?.message ?? toastNotifications.messages.failsToload,
        );
      },
    });
  }

  protected updateEmergencyAccessSettings() {
    this.loadingEmergencySettings.set(true);
    const data: EmergencyAccessSettings = this.EmergencyAccessForm.value;
    this.isUpdating.set(true);
    this.emergencyAccessService.updateEmergencyAccessSettings(data).subscribe({
      next: (response) => {
        this.loadingEmergencySettings.set(false);
        this.toast.show(
          toastNotifications.operations.update,
          toastNotifications.status.success,
          response.message ?? toastNotifications.messages.recordUpdated,
        );
        this.isUpdating.set(false);
        this.EmergencyAccessForm.markAsUntouched();
      },
      error: (error) => {
        this.loadingEmergencySettings.set(false);
        this.toast.show(
          toastNotifications.operations.fail,
          toastNotifications.status.error,
          error.error?.message ?? toastNotifications.messages.failsToload,
        );
        this.isUpdating.set(false);
      },
    });
  }

  protected toggleAction(type: ActionType) {
    if (type === 'CREATE') {
      this.createEmergencyContact(this.EmergencyContactForm.value);
    } else if (type === 'UPDATE') {
      this.updateEmergencyContact(this.EmergencyContactForm.value);
    }
  }
}
