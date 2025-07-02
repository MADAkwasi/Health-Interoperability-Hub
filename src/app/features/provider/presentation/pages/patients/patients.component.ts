import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { SettingsHeadingComponent } from '@shared/components/settings-heading/settings-heading.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { ArrowRight, LucideAngularModule, Search } from 'lucide-angular';
import { InputComponent } from '@shared/components/input/input.component';
import { SelectInputComponent } from '@shared/components/select-input/select-input.component';
import { TableComponent } from '@shared/components/table/table.component';
import { patientTableHeadColumns } from '@shared/constants/table';
import { Router } from '@angular/router';
import { PatientResponse } from '@shared/models/patient';
import { PatientService } from '@core/services/patient/patient.service';
import { finalize } from 'rxjs';
import { ToastService } from '@core/services/toast/toast.service';
import { toastNotifications } from '@shared/constants/toast';
import { LoaderComponent } from '@shared/components/loader/loader.component';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-patients-page',
  standalone: true,
  imports: [
    SettingsHeadingComponent,
    ButtonComponent,
    LucideAngularModule,
    InputComponent,
    SelectInputComponent,
    TableComponent,
    LoaderComponent,
  ],
  templateUrl: './patients.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientsPageComponent {
  private readonly router = inject(Router);
  private readonly patientService = inject(PatientService);
  private readonly toast = inject(ToastService);
  protected readonly patients = signal<PatientResponse[]>([]);
  protected readonly isFetchingPatients = signal(false);
  protected readonly icons = { ArrowRight, Search };
  protected readonly headColumns = patientTableHeadColumns;
  protected readonly searchKeyword = signal(new FormControl(''));

  constructor() {
    const { status, messages, operations } = toastNotifications;
    this.isFetchingPatients.set(true);
    this.patientService
      .getAllPatients()
      .pipe(finalize(() => this.isFetchingPatients.set(false)))
      .subscribe({
        next: (response) => this.patients.set(response.content),
        error: () => this.toast.show(operations.fail, status.error, messages.loadFailure),
      });
  }

  protected handlePatientSearch() {
    const { value } = this.searchKeyword();

    if (!value) return;

    this.isFetchingPatients.set(true);

    this.patientService
      .getPatientBySearch(value)
      .pipe(finalize(() => this.isFetchingPatients.set(false)))
      .subscribe({
        next: (response) => this.patients.set(response.content),
        error: () => this.patients.set([]),
      });
  }

  protected handleViewRecords(id: string): void {
    const patient = this.patients().find((patient) => patient.id === id);

    if (patient?.hasConsent) this.router.navigate(['/provider/patients', id]);
    else {
      const { status, operations } = toastNotifications;

      this.patientService.requestAccess(id).subscribe({
        next: () => this.toast.show(operations.request, status.error),
        error: () => this.toast.show(operations.actionFail, status.error),
      });
    }
  }
}
