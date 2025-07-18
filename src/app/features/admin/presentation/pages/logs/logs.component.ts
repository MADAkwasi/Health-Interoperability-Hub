import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl } from '@angular/forms';
import { InputComponent, PaginationComponent } from '@shared/components';
import { LucideAngularModule, Search } from 'lucide-angular';
import { DateDropdownComponent } from '../../components/date-dropdown/dropdown.component';
import { ExportDropdownComponent } from '../../components/export-dropdown/export-dropdown.component';

import { DropdownItem, LogEntry, Pageable } from '@shared/models/logs';
import { LogsService } from '@core/services/logs/logs.service';
import { DatePipe, CommonModule } from '@angular/common';
import { LoaderComponent } from '@shared/components/loader/loader.component';
import { ActivatedRoute } from '@angular/router';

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
  private readonly route = inject(ActivatedRoute);

  public logs = signal<LogEntry[]>([]);
  public loading = signal<boolean>(false);
  public totalRecords = signal<number>(0);
  public numOfPages = signal<number>(1);
  public currentPage = signal<number>(0);
  public itemsPerPage = 12;
  public selectedDate = signal<string>('');

  public exportOptions: DropdownItem[] = [
    { id: 'excel', label: 'Excel', url: '/api/logs/export/excel' },
    { id: 'csv', label: 'CSV', url: '/api/logs/export/csv' },
    { id: 'pdf', label: 'PDF', url: '/api/logs/export/pdf' },
  ];

  constructor() {
    this.route.queryParams.subscribe((params) => {
      const pageNumber = parseInt(params['page'] ?? '0', 10);
      const pageSize = parseInt(params['size'] ?? this.itemsPerPage.toString(), 10);
      const date = parseInt(params['date'] ?? '');

      this.currentPage.set(pageNumber > 0 ? pageNumber - 1 : 0);
      this.selectedDate.set(isNaN(date) ? '' : date.toString());
      if (pageSize > 0) this.itemsPerPage = pageSize;
      this.getLogs();
    });
  }

  getLogs(): void {
    this.loading.set(true);
    const params: Pageable = {
      pageNumber: this.currentPage(),
      pageSize: this.itemsPerPage,
    };
    if (this.searchControl.value) {
      params['search'] = this.searchControl.value;
    }
    if (this.selectedDate) {
      params['date'] = this.selectedDate();
    }
    this.logsService.getLogs(params).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.logs.set(response.data.content);
        this.totalRecords.set(response.data.totalElements);
        this.numOfPages.set(response.data.totalPages);
      },
      error: () => {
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

  onDateSelected(dateId: string): void {
    this.selectedDate.set(dateId);
    this.currentPage.set(0);
  }

  onPageChange(page: unknown): void {
    const pageNumber = typeof page === 'number' ? page : Number(page);
    this.currentPage.set(pageNumber);
    this.getLogs();
  }
}
