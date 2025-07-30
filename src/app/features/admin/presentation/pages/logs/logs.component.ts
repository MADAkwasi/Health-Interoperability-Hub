import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  DestroyRef,
  OnInit,
  OnDestroy,
} from '@angular/core';
import { FormControl } from '@angular/forms';
import { InputComponent, PaginationComponent } from '@shared/components';
import { LucideAngularModule, Search } from 'lucide-angular';
import { DateDropdownComponent } from '../../components/date-dropdown/dropdown.component';
import { ExportDropdownComponent } from '../../components/export-dropdown/export-dropdown.component';
import { DropdownItem, LogEntry, Pageable } from '@shared/models/logs';
import { LogsService } from '@core/services/logs/logs.service';
import { DatePipe, CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { environment } from '@core/environments/environments';
import { ThemedLoaderComponent } from '@shared/components/themed-loader/themed-loader.component';
import { SeoService } from '@core/services/seo/seo.service';
import { PAGES_SEO_METADATA } from '@shared/constants/seo';
import { Subscription } from 'rxjs';
import { PageTitles } from '@shared/models/seo';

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
    ThemedLoaderComponent,
  ],
  templateUrl: './logs.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LogsPageComponent implements OnInit, OnDestroy {
  private readonly logsService = inject(LogsService);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly seo = inject(SeoService);
  private readonly metadata = PAGES_SEO_METADATA.find(
    (page) => page.title === PageTitles.AUDIT_LOGS_ADMIN,
  );

  public logs = signal<LogEntry[]>([]);
  public loading = signal<boolean>(false);
  public totalRecords = signal<number>(0);
  public numOfPages = signal<number>(1);
  public currentPage = signal<number>(0);
  public selectedDate = signal<string>('');

  public searchControl = new FormControl('');
  public readonly searchIcon = Search;
  public readonly baseUrl = environment.gatewayUrl;
  public itemsPerPage = 12;
  private readonly subscriptions = new Subscription();

  constructor() {
    const routeSub = this.route.queryParams.subscribe((params) => {
      const pageNumber = parseInt(params['page'] ?? '0', 10);
      const pageSize = parseInt(params['size'] ?? this.itemsPerPage.toString(), 10);
      const period = params['period'] ?? '';
      this.currentPage.set(pageNumber > 0 ? pageNumber - 1 : 0);
      this.selectedDate.set(period);
      if (pageSize > 0) this.itemsPerPage = pageSize;
      this.getLogs();
    });

    const searchSub = this.searchControl.valueChanges
      .pipe(debounceTime(1000), distinctUntilChanged(), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.currentPage.set(0);
        this.getLogs();
      });

    this.subscriptions.add(routeSub);
    this.subscriptions.add(searchSub);
  }

  get exportOptions(): DropdownItem[] {
    return [
      { id: 'excel', label: 'Excel', url: this.buildExportUrl('EXCEL'), extension: 'xlsx' },
      { id: 'csv', label: 'CSV', url: this.buildExportUrl('CSV'), extension: 'csv' },
      { id: 'pdf', label: 'PDF', url: this.buildExportUrl('PDF'), extension: 'pdf' },
    ];
  }

  private buildExportUrl(exportType: string): string {
    const params: Record<string, string> = {
      exportType,
    };
    if (this.selectedDate()) params['period'] = this.selectedDate();
    if (this.searchControl.value) params['searchQuery'] = this.searchControl.value;
    const queryString = new URLSearchParams(params).toString();
    return `${this.baseUrl}/audit/logs/export?${queryString}`;
  }

  protected downloadExport(data: DropdownItem) {
    this.logsService
      .exportLogs({
        exportType: data.id as string,
        period: this.selectedDate(),
        searchQuery: this.searchControl.value ?? undefined,
      })
      .subscribe((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `logs.${data.extension}`;
        a.click();
        window.URL.revokeObjectURL(url);
      });
  }

  private getLogs(): void {
    this.loading.set(true);
    const params: Pageable = {
      pageNumber: this.currentPage(),
      pageSize: this.itemsPerPage,
    };
    if (this.searchControl.value) {
      params['searchQuery'] = this.searchControl.value;
    }
    if (this.selectedDate()) {
      params['period'] = this.selectedDate();
    }
    this.logsService.getLogs(params).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.logs.set(response.content);
        this.totalRecords.set(response.totalElements);
        this.numOfPages.set(response.totalPages);
      },
      error: () => {
        this.totalRecords.set(0);
        this.numOfPages.set(1);
        this.loading.set(false);
      },
    });
  }

  protected onDateSelected(dateId: string): void {
    this.selectedDate.set(dateId);
    this.currentPage.set(0);
    this.getLogs();
  }

  protected onPageChange(page: unknown): void {
    const pageNumber = typeof page === 'number' ? page : Number(page);
    this.currentPage.set(pageNumber);
    this.getLogs();
  }

  ngOnInit(): void {
    if (this.metadata) {
      const { title, description, keywords, url } = this.metadata;
      this.seo.updateMetaData({
        title,
        description,
        url,
        keywords,
      });
    } else {
      this.seo.updateMetaData({
        title: PageTitles.AUDIT_LOGS_ADMIN,
        description: 'View and manage audit logs for the admin panel.',
        url: window.location.href,
        keywords: 'audit, logs, admin',
      });
    }
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
}
