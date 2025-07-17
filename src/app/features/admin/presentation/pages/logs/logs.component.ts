import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl } from '@angular/forms';
import { InputComponent, PaginationComponent } from '@shared/components';
import { LucideAngularModule, Search } from 'lucide-angular';
import { DateDropdownComponent } from '../../components/date-dropdown/dropdown.component';
import { ExportDropdownComponent } from '../../components/export-dropdown/export-dropdown.component';
import { DropdownItem } from '@shared/models';
import { LogEntry } from '@shared/models/logs';
import { LogsService } from '@core/services/logs/logs.service';
import { DatePipe, CommonModule } from '@angular/common';
import { LoaderComponent } from '@shared/components/loader/loader.component';

@Component({
  selector: 'app-logs-page',
  standalone: true,
  imports: [
    InputComponent,
    PaginationComponent,
    LucideAngularModule,
    DateDropdownComponent,
    ExportDropdownComponent,
    DatePipe,
    CommonModule,
    LoaderComponent,
  ],
  templateUrl: './logs.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LogsPageComponent {
  private readonly logsService = inject(LogsService);
  public searchControl = new FormControl('');
  public readonly searchIcon = Search;

  public logs = signal<LogEntry[]>([]);
  public loading = signal<boolean>(false);
  public totalRecords = signal<number>(0);
  public numOfPages = signal<number>(1);
  public currentPage = signal<number>(0);
  public itemsPerPage = 12;
  public selectedDate: string | boolean = '';

  public exportOptions: DropdownItem[] = [
    { id: 'excel', label: 'Excel', url: '/api/logs/export/excel' },
    { id: 'csv', label: 'CSV', url: '/api/logs/export/csv' },
    { id: 'pdf', label: 'PDF', url: '/api/logs/export/pdf' },
  ];

  constructor() {
    this.getLogs();
  }

  getLogs(): void {
    this.loading.set(true);
    const params: Record<string, string | number | boolean> = {
      pageNumber: this.currentPage(),
      pageSize: this.itemsPerPage,
    };
    if (this.searchControl.value) {
      params['search'] = this.searchControl.value;
    }
    if (this.selectedDate) {
      params['date'] = this.selectedDate;
    }
    this.logsService.getLogs(params).subscribe({
      next: (response) => {
        this.logs.set(response.content);
        this.totalRecords.set(response.totalElements);
        this.numOfPages.set(response.totalPages);
        this.loading.set(false);
      },
      error: () => {
        this.logs.set([]);
        this.totalRecords.set(0);
        this.numOfPages.set(1);
        this.loading.set(false);
      },
    });
  }

  searchControlChange(): void {
    this.currentPage.set(0);
    this.getLogs();
  }

  onDateSelected(dateId: string | boolean): void {
    this.selectedDate = dateId;
    this.currentPage.set(0);
    this.getLogs();
  }

  onPageChange(page: unknown): void {
    const pageNumber = typeof page === 'number' ? page : Number(page);
    this.currentPage.set(pageNumber);
    this.getLogs();
  }
}
