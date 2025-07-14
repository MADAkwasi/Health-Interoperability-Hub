import { CommonModule } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ListContainerComponent, InputComponent, ModalComponent } from '@shared/components';
import { mockedUserMedications } from '@shared/constants/user';
import { LucideAngularModule, X } from 'lucide-angular';
import { DatePickerComponent } from '@shared/components/datepicker/datepicker.component';
import { checkFieldErrors } from '@shared/utils/helpers/errorHandlers';
import { Router } from '@angular/router';
import { Patient } from '@shared/models/patient';

@Component({
  selector: 'app-medications',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    InputComponent,
    ReactiveFormsModule,
    ListContainerComponent,
    ModalComponent,
    DatePickerComponent,
  ],
  templateUrl: './medications.component.html',
})
export class MedicationsComponent {
  protected labResults = mockedUserMedications;
  public paginated = input<boolean>(false);
  public checkFieldErrors = checkFieldErrors;
  private readonly router = inject(Router);
  public patient = input<Patient | null>(null);

  public medicationFrom!: FormGroup;

  public isAddMedicationModalOpen = false;
  public icons = { X };
  toggleAddModal() {
    this.isAddMedicationModalOpen = !this.isAddMedicationModalOpen;
  }

  constructor() {
    this.medicationFrom = new FormGroup({
      name: new FormControl('', Validators.required),
      dosage: new FormControl('', Validators.required),
      date: new FormControl('', Validators.required),
    });
  }

  visitAllMedications() {
    this.router.navigate(['/provider', 'patients', this.patient()?.id, 'medications']);
  }

  get name() {
    return this.medicationFrom.get('name') as FormControl;
  }

  get dosage() {
    return this.medicationFrom.get('dosage') as FormControl;
  }

  get date() {
    return this.medicationFrom.get('date') as FormControl;
  }
  saveChanges() {
    this.toggleAddModal();
  }
  cancelAddModal() {
    this.toggleAddModal();
  }
}
