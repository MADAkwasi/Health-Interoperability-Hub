import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PatientVisit } from '@shared/models';
import { ThemedLoaderComponent } from '@shared/components/themed-loader/themed-loader.component';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-visit-history',
  standalone: true,
  imports: [ThemedLoaderComponent, DatePipe],
  templateUrl: './visit-history.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VisitHistoryComponent {
  public readonly visits = input.required<PatientVisit[]>();
  public readonly isFetching = input.required<boolean>();
}
