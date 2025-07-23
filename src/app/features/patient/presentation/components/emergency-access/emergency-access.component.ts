import { Component, signal } from '@angular/core';
import { SlideToggleComponent } from '@shared/components/slide-toggle/slide-toggle.component';
import {
  ButtonComponent,
  CheckboxComponent,
  InputComponent,
  SelectInputComponent,
} from '@shared/components';
import { LucideAngularModule, X } from 'lucide-angular';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActionType } from '@shared/models/sharing-table';
import { EmmergencyContactForm } from '@shared/models/patientSharing';
import { gender, roles } from '@shared/constants/patientSharing';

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
  ],
  templateUrl: './emergency-access.component.html',
})
export class EmergencyAccessComponent {
  public readonly isModalOpen = signal(false);
  public readonly closeIcon = X;
  public EmmergencyContactForm!: FormGroup;
  public actionType = signal<ActionType>('CREATE');
  public readonly genderOptions = gender;
  public readonly roleOptions = roles;

  constructor() {
    this.EmmergencyContactForm = new FormGroup({
      firstName: new FormControl(''),
      lastName: new FormControl(''),
      email: new FormControl(''),
      phone: new FormControl(''),
      role: new FormControl(''),
      gender: new FormControl(''),
      homeAddress: new FormControl(''),
    });
  }

  get firstName() {
    return this.EmmergencyContactForm.get('firstName') as FormControl;
  }
  get lastName() {
    return this.EmmergencyContactForm.get('lastName') as FormControl;
  }
  get email() {
    return this.EmmergencyContactForm.get('email') as FormControl;
  }
  get phone() {
    return this.EmmergencyContactForm.get('phone') as FormControl;
  }
  get role() {
    return this.EmmergencyContactForm.get('role') as FormControl;
  }
  get gender() {
    return this.EmmergencyContactForm.get('gender') as FormControl;
  }
  get homeAddress() {
    return this.EmmergencyContactForm.get('homeAddress') as FormControl;
  }

  toggleCreate() {
    this.isModalOpen.set(!this.isModalOpen());
    this.actionType.set('CREATE');
  }

  toggleUpdate() {
    this.isModalOpen.set(!this.isModalOpen());
    this.actionType.set('UPDATE');
  }

  createEmmergencyContact(data: EmmergencyContactForm) {
    if (this.EmmergencyContactForm.valid) {
      console.warn('Form submitted:', data);
      this.isModalOpen.set(false);
      this.EmmergencyContactForm.reset();
    }
  }

  toggleModal() {
    this.isModalOpen.set(!this.isModalOpen());
  }

  updateEmmergencyContact(data: EmmergencyContactForm) {
    if (this.EmmergencyContactForm.valid) {
      console.warn('Form updated:', data);
      this.isModalOpen.set(false);
    }
  }

  toggleAction(type: ActionType) {
    if (type === 'CREATE') {
      this.createEmmergencyContact(this.EmmergencyContactForm.value);
    } else if (type === 'UPDATE') {
      this.updateEmmergencyContact(this.EmmergencyContactForm.value);
    }
  }
}
