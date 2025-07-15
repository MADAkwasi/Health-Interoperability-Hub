import { Component, DestroyRef, inject, signal } from '@angular/core';
import { AllergiesConditionsComponent } from './allergies-conditions/allergies-conditions.component';
import { LabResultsComponent } from './lab-results/lab-results.component';
import { MedicationsComponent } from './medications/medications.component';
import { ImmunizationComponent } from './immunization/immunization.component';
import { VitalsHistoryComponent } from './vitals-history/vitals-history.component';
import { ActivatedRoute, Router } from '@angular/router';
import { Patient } from '@shared/models/patient';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-user-records',
  standalone: true,
  imports: [
    AllergiesConditionsComponent,
    LabResultsComponent,
    MedicationsComponent,
    ImmunizationComponent,
    VitalsHistoryComponent,
  ],
  templateUrl: './user-records.component.html',
})
export class UserRecordsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly patient = signal<Patient | null>(null);
  constructor() {
    this.route.params.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: {},
        replaceUrl: true,
      });
    });
  }
}
