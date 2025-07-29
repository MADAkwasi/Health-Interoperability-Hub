import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-patients-support-page',
  standalone: true,
  imports: [],
  templateUrl: './patients-support.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientSupportPageComponent {}
