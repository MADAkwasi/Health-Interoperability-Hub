import { CommonModule, DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  inject,
  input,
  signal,
} from '@angular/core';
import { ButtonComponent } from '@shared/components';
import { labResultsHeadColumns } from '@shared/constants/table';
import { LabResultsData } from '@shared/models/labResults';
import { ArrowDownToLine, Eye, FileText, LucideAngularModule } from 'lucide-angular';
import { ThemedLoaderComponent } from '@shared/components/themed-loader/themed-loader.component';
import { LabResultsService } from '@core/services/lab-results/lab-results.service';
import { catchError, finalize } from 'rxjs';
import { ToastService } from '@core/services/toast/toast.service';
import { toastNotifications } from '@shared/constants/toast';
import { downloadBlob } from '@shared/utils/helpers/downloader';

@Component({
  selector: 'app-lab-results',
  standalone: true,
  imports: [LucideAngularModule, CommonModule, ButtonComponent, DatePipe, ThemedLoaderComponent],
  templateUrl: './lab-results.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LabResultsComponent {
  private readonly labResultService = inject(LabResultsService);
  private readonly toast = inject(ToastService);
  private readonly download = downloadBlob;
  protected readonly headCols = labResultsHeadColumns;
  protected readonly icons = { FileText, ArrowDownToLine, Eye };
  public readonly labs = input.required<LabResultsData[]>();
  public readonly isFetching = input.required<boolean>();
  protected readonly headColsFilter = ['Date', 'Result'];
  protected readonly contextMenuIndex = signal<number | null>(null);
  protected readonly isDownloading = signal(false);

  @HostListener('document:click', ['$event'])
  protected handleDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const isActionButton = target.closest('[title="actions-btn"]');
    const isContextMenu = target.closest('ul[class*="absolute"]');

    if (!isActionButton && !isContextMenu) {
      this.contextMenuIndex.set(null);
    }
  }

  protected toggleViewingActions(index: number): void {
    if (this.contextMenuIndex() === index) this.contextMenuIndex.set(null);
    else this.contextMenuIndex.set(index);
  }

  protected downloadResult(id: number): void {
    const { operations, status } = toastNotifications;
    this.isDownloading.set(true);

    this.labResultService
      .downloadLabResult(id)
      .pipe(
        finalize(() => this.isDownloading.set(false)),
        catchError((err) => {
          this.toast.show(operations.fail, status.error, err.error.message);
          return [];
        }),
      )
      .subscribe((blob) => {
        this.download(blob, `lab-result-${id}.pdf`);
      });
  }
}
