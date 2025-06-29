import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { patients } from '@shared/constants/patients';
import { Patient } from '@shared/models/patient';
import { getAgeFromDOB } from '@shared/utils/helpers/dates';
import { ButtonComponent } from '@shared/components/button/button.component';
import { ChevronRight, LucideAngularModule } from 'lucide-angular';
import { TabsComponent } from '@shared/components/tabs/tabs.component';
import { TabComponent } from '@shared/components/tab/tab.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PatientVisitsComponent } from '../../components/patient-visits/patient-visits.component';
import { PatientNotesComponent } from '../../components/patient-notes/patient-notes.component';
import { UserRecordsComponent } from '../../components/patient-records/user-records.component';
import { DocumentsComponent } from '../../components/documents/documents.component';

@Component({
  selector: 'app-patient-page',
  standalone: true,
  imports: [
    DatePipe,
    ButtonComponent,
    RouterLink,
    LucideAngularModule,
    TabsComponent,
    TabComponent,
    PatientVisitsComponent,
    PatientNotesComponent,
    UserRecordsComponent,
    DocumentsComponent,
  ],
  templateUrl: './patient.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientPageComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  protected readonly icons = { ChevronRight };
  protected readonly patientId = signal('');
  protected readonly getAgeFromDOB = getAgeFromDOB;
  protected readonly patient = signal<Patient | null>(null);

  constructor() {
    this.route.params.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((param) => {
      const id = param['id'];
      this.patient.set(patients.find((p) => p.id === id) ?? null);

      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: {},
        replaceUrl: true,
      });
    });
  }
}
