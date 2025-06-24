import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Visit } from '@shared/models/patient';
import { ButtonComponent } from '@shared/components/button/button.component';
import { DatePipe } from '@angular/common';
import { Calendar, FileText, LucideAngularModule, User } from 'lucide-angular';

@Component({
  selector: 'app-patient-visits',
  standalone: true,
  imports: [ButtonComponent, DatePipe, LucideAngularModule],
  templateUrl: './patient-visits.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientVisitsComponent {
  protected readonly icons = { Calendar, User, FileText };
  public readonly visits = input.required<Visit[]>();
}
