import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-appointments-page',
  standalone: true,
  imports: [],
  templateUrl: './appointments.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppointmentsPageComponent {}
