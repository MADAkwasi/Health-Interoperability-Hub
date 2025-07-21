import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PatientVisit } from '@shared/models';
import { ThemedLoaderComponent } from '@shared/components/themed-loader/themed-loader.component';

@Component({
  selector: 'app-visit-history',
  standalone: true,
  imports: [ThemedLoaderComponent],
  templateUrl: './visit-history.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VisitHistoryComponent {
  public readonly visits = input.required<PatientVisit[]>();
  public readonly isFetching = input.required<boolean>();
}
