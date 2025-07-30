import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ThemedLoaderComponent } from '@shared/components/themed-loader/themed-loader.component';
import { MedicationsData } from '@shared/models/medications';

@Component({
  selector: 'app-medications',
  standalone: true,
  imports: [DatePipe, ThemedLoaderComponent],
  templateUrl: './medications.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MedicationsComponent {
  public readonly medications = input.required<MedicationsData[]>();
  public readonly isFetching = input.required<boolean>();
}
