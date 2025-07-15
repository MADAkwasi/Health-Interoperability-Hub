import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ListContainerComponent, InputComponent, ModalComponent } from '@shared/components';
import { mockedUserVitals } from '@shared/constants/user';
import { LucideAngularModule, X } from 'lucide-angular';
import { checkFieldErrors } from '@shared/utils/helpers/errorHandlers';
import { ActivatedRoute, Router } from '@angular/router';
import { Patient } from '@shared/models/patient';

@Component({
  selector: 'app-vitals-history',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    InputComponent,
    ReactiveFormsModule,
    ListContainerComponent,
    ModalComponent,
  ],
  templateUrl: './vitals-history.component.html',
})
export class VitalsHistoryComponent {
  protected labResults = mockedUserVitals;
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  public paginated = input<boolean>(false);
  private readonly destroyRef = inject(DestroyRef);
  public readonly patient = input<Patient | null>(null);

  public vitalsFrom!: FormGroup;
  public checkFieldErrors = checkFieldErrors;
  constructor() {
    this.vitalsFrom = new FormGroup({
      name: new FormControl('', Validators.required),
      status: new FormControl('', Validators.required),
      details: new FormControl('', Validators.required),
    });
  }

  visitAllVitals() {
    this.router.navigate(['/provider', 'patients', this.patient()?.id, 'vitals']);
  }

  get name() {
    return this.vitalsFrom.get('name') as FormControl;
  }

  get status() {
    return this.vitalsFrom.get('status') as FormControl;
  }
  get details() {
    return this.vitalsFrom.get('details') as FormControl;
  }

  public isAddMedicationModalOpen = false;
  public icons = { X };
  toggleAddModal() {
    this.isAddMedicationModalOpen = !this.isAddMedicationModalOpen;
  }
  saveChanges() {
    this.toggleAddModal();
  }
  cancelAddModal() {
    this.toggleAddModal();
  }
}
