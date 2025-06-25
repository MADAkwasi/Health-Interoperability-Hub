import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { InputComponent } from '@shared/components/input/input.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { Visit } from '@shared/models/patient';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-patient-notes',
  standalone: true,
  imports: [InputComponent, ButtonComponent, DatePipe],
  templateUrl: './patient-notes.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientNotesComponent {
  public readonly visits = input.required<Visit[]>();
}
