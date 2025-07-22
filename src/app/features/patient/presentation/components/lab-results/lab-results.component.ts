import { CommonModule, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { ButtonComponent } from '@shared/components';
import { labResultsHeadColumns } from '@shared/constants/table';
import { LabResultsData } from '@shared/models/labResults';
import { ArrowDownToLine, Eye, FileText, LucideAngularModule } from 'lucide-angular';
import { ThemedLoaderComponent } from '@shared/components/themed-loader/themed-loader.component';

@Component({
  selector: 'app-lab-results',
  standalone: true,
  imports: [LucideAngularModule, CommonModule, ButtonComponent, DatePipe, ThemedLoaderComponent],
  templateUrl: './lab-results.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LabResultsComponent {
  protected readonly headCols = labResultsHeadColumns;
  protected readonly icons = { FileText, ArrowDownToLine, Eye };
  public readonly labs = input.required<LabResultsData[]>();
  public readonly isFetching = input.required<boolean>();
  protected readonly headColsFilter = ['Date', 'Result'];
  protected readonly contextMenuIndex = signal<number | null>(null);

  protected toggleViewingActions(index: number): void {
    if (this.contextMenuIndex() === index) this.contextMenuIndex.set(null);
    else this.contextMenuIndex.set(index);
  }
}
