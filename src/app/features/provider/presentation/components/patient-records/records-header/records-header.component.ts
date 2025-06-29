import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { patients } from '@shared/constants/patients';
import { Patient } from '@shared/models/patient';
import { LucideAngularModule, ChevronRight } from 'lucide-angular';

@Component({
  selector: 'app-records-header',
  standalone: true,
  imports: [LucideAngularModule, RouterModule],
  templateUrl: './records-header.component.html',
})
export class RecordsHeaderComponent {
  protected readonly icons = { ChevronRight };
  public page = input<string>('');
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  public readonly patient = signal<Patient | null>(null);
  constructor() {
    this.route.params.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((param) => {
      const id = param['id'];
      this.patient.set(patients.find((patient) => patient.id === id) ?? null);

      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: {},
        replaceUrl: true,
      });
    });
  }
}
