import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { patients } from '@shared/constants/patients';
import { Patient } from '@shared/models/patient';
import { getAgeFromDOB } from '@shared/utils/helpers/dates';
import { ButtonComponent } from '@shared/components/button/button.component';
import { ChevronRight, LucideAngularModule } from 'lucide-angular';
import { TabsComponent } from '@shared/components/tabs/tabs.component';
import { TabComponent } from '@shared/components/tab/tab.component';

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
  ],
  templateUrl: './patient.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientPageComponent {
  private readonly route = inject(ActivatedRoute);
  protected readonly icons = { ChevronRight };
  protected readonly patientId = signal('');
  protected readonly getAgeFromDOB = getAgeFromDOB;
  protected readonly patient = signal<Patient | null>(null);

  constructor() {
    this.route.params.subscribe((param) => {
      const id = param['id'];
      this.patient.set(patients.find((p) => p.id === id) ?? null);
    });
  }
}
