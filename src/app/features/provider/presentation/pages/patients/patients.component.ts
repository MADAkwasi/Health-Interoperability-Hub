import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-patients-page',
  standalone: true,
  imports: [],
  templateUrl: './patients.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientsPageComponent {}
