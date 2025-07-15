import { CommonModule } from '@angular/common';
import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ListContainerComponent } from '@shared/components/list-container/list-container.component';
import { LabResultsService } from '@core/services/lab-results/lab-results.service';
import { LabResultsData } from '@shared/models/labResults';
import { ToastService } from '@core/services/toast/toast.service';
import { toastNotifications } from '@shared/constants/toast';
import { RecordSkelectonComponent } from '../record-skelecton/record-skelecton.component';
import { formatDate } from '@shared/utils/helpers/dates';

@Component({
  selector: 'app-lab-results',
  standalone: true,
  imports: [CommonModule, ListContainerComponent, RecordSkelectonComponent],
  templateUrl: './lab-results.component.html',
})
export class LabResultsComponent implements OnInit {
  public readonly labResults = signal<LabResultsData[] | []>([]);
  public readonly paginated = input<boolean>(false);
  public readonly patientId = input<string>('');
  public readonly loading = signal<boolean>(false);
  private readonly router = inject(Router);
  private readonly labResultsService = inject(LabResultsService);
  private readonly toast = inject(ToastService);
  protected readonly formatDate = formatDate;
  public readonly filteredResults = computed(() =>
    this.paginated() ? this.labResults() : this.labResults().slice(0, 3),
  );

  getLabResults(id: string): void {
    this.loading.set(true);
    this.labResultsService.getLabResults(id).subscribe({
      next: (response) => {
        this.labResults.set(response.data);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.toast.show(
          toastNotifications.operations.fail,
          toastNotifications.status.error,
          toastNotifications.messages.failsToload,
        );
      },
    });
  }

  visitAllLabResults() {
    this.router.navigate(['/provider', 'patients', this.patientId(), 'lab-results']);
  }

  ngOnInit(): void {
    this.getLabResults(this.patientId());
  }
}
