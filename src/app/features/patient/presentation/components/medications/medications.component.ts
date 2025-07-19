import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Medication } from '@shared/models';
import { ThemedLoaderComponent } from '@shared/components/themed-loader/themed-loader.component';

@Component({
  selector: 'app-medications',
  standalone: true,
  imports: [DatePipe, ThemedLoaderComponent],
  templateUrl: './medications.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MedicationsComponent {
  protected readonly medications = input.required<Medication[]>();
  protected readonly isFetching = input.required<boolean>();
}
