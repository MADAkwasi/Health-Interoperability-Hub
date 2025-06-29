import { CommonModule } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ListContainerComponent, InputComponent, ModalComponent } from '@shared/components';
import { mockedUserImmunization } from '@shared/constants/user';
import { Patient } from '@shared/models/patient';
import { checkFieldErrors } from '@shared/utils/helpers/errorHandlers';
import { LucideAngularModule, X } from 'lucide-angular';

@Component({
  selector: 'app-immunization',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    InputComponent,
    ReactiveFormsModule,
    ListContainerComponent,
    ModalComponent,
  ],
  templateUrl: './immunization.component.html',
})
export class ImmunizationComponent {
  protected labResults = mockedUserImmunization;
  public immunizationFrom!: FormGroup;
  public checkFieldErrors = checkFieldErrors;
  public isAddMedicationModalOpen = false;
  public paginated = input<boolean>(false);
  public patient = input<Patient | null>(null);
  private readonly router = inject(Router);

  public icons = { X };
  toggleAddModal() {
    this.isAddMedicationModalOpen = !this.isAddMedicationModalOpen;
  }

  visitAllImmunizations() {
    this.router.navigate(['/provider', 'patients', this.patient()?.id, 'immunizations']);
  }

  constructor() {
    this.immunizationFrom = new FormGroup({
      name: new FormControl('', Validators.required),
      duration: new FormControl('', Validators.required),
    });
  }

  get name() {
    return this.immunizationFrom.get('name') as FormControl;
  }
  get duration() {
    return this.immunizationFrom.get('duration') as FormControl;
  }
  saveChanges() {
    this.toggleAddModal();
  }
  cancelAddModal() {
    this.toggleAddModal();
  }
}
