import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectUserProfile } from '@core/store';
import { PatientHomeCards } from '@shared/constants/patientHome';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ListContainerComponent } from '@shared/components';
import { Medication, PatientVisit } from '@shared/models';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterLink, ListContainerComponent, DatePipe],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {
  private readonly store = inject(Store);
  protected readonly user = this.store.selectSignal(selectUserProfile);
  protected readonly cards = signal(PatientHomeCards);
  protected readonly appointments = signal<PatientVisit[]>([]);
  protected readonly medications = signal<Medication[]>([]);
}
