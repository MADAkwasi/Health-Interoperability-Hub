import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { LogsPageComponent } from './logs.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { LogsService } from '@core/services/logs/logs.service';
import { of, throwError, Subject } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { LogEntry } from '@shared/models/logs';

const mockLogs: LogEntry[] = [
  {
    id: '1',
    action: 'Login',
    details: 'User logged in',
    status: 'SUCCESS',
    timestamp: '2024-01-01T12:00:00Z',
    username: 'user1',
    userRole: 'admin',
  },
  {
    id: '2',
    action: 'Logout',
    details: 'User logged out',
    status: 'FAILED',
    timestamp: '2024-01-02T13:00:00Z',
    username: 'user2',
    userRole: 'user',
  },
];

const mockLogsService = {
  getLogs: jest.fn(),
  exportLogs: jest.fn(),
};

const queryParams$ = new Subject<Record<string, string>>();
const mockActivatedRoute = {
  queryParams: queryParams$.asObservable(),
};

describe('LogsPageComponent', () => {
  let component: LogsPageComponent;
  let fixture: ComponentFixture<LogsPageComponent>;

  beforeEach(async () => {
    jest.clearAllMocks();
    await TestBed.configureTestingModule({
      imports: [LogsPageComponent, HttpClientTestingModule],
      providers: [
        { provide: LogsService, useValue: mockLogsService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(LogsPageComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch logs on init with query params', () => {
    mockLogsService.getLogs.mockReturnValue(
      of({ content: mockLogs, totalElements: 2, totalPages: 1 }),
    );
    queryParams$.next({ page: '2', size: '10', period: 'last30days' });
    expect(component.currentPage()).toBe(1);
    expect(component.selectedDate()).toBe('last30days');
    expect(component.itemsPerPage).toBe(10);
    expect(mockLogsService.getLogs).toHaveBeenCalled();
  });

  it('should handle getLogs success', () => {
    mockLogsService.getLogs.mockReturnValue(
      of({ content: mockLogs, totalElements: 2, totalPages: 1 }),
    );
    component['getLogs']();
    expect(component.logs()).toEqual(mockLogs);
    expect(component.totalRecords()).toBe(2);
    expect(component.numOfPages()).toBe(1);
    expect(component.loading()).toBe(false);
  });

  it('should handle getLogs error', () => {
    mockLogsService.getLogs.mockReturnValue(throwError(() => new Error('fail')));
    component['getLogs']();
    expect(component.totalRecords()).toBe(0);
    expect(component.numOfPages()).toBe(1);
    expect(component.loading()).toBe(false);
  });

  it('should debounce search and fetch logs', fakeAsync(() => {
    mockLogsService.getLogs.mockReturnValue(
      of({ content: mockLogs, totalElements: 2, totalPages: 1 }),
    );
    component.searchControl.setValue('test');
    tick(1000);
    expect(component.currentPage()).toBe(0);
    expect(mockLogsService.getLogs).toHaveBeenCalled();
  }));

  it('should reset page and fetch logs on date select', () => {
    mockLogsService.getLogs.mockReturnValue(
      of({ content: mockLogs, totalElements: 2, totalPages: 1 }),
    );
    component['onDateSelected']('last7days');
    expect(component.selectedDate()).toBe('last7days');
    expect(component.currentPage()).toBe(0);
  });

  it('should change page and fetch logs', () => {
    mockLogsService.getLogs.mockReturnValue(
      of({ content: mockLogs, totalElements: 2, totalPages: 1 }),
    );
    component['onPageChange'](2);
    expect(component.currentPage()).toBe(2);
    expect(mockLogsService.getLogs).toHaveBeenCalled();
  });

  it('should build export URLs with current filters', () => {
    component.selectedDate.set('last30days');
    component.searchControl.setValue('foo');
    const options = component.exportOptions;
    expect(options.find((o) => o.id === 'excel')?.url).toContain('exportType=EXCEL');
    expect(options.find((o) => o.id === 'csv')?.url).toContain('exportType=CSV');
    expect(options.find((o) => o.id === 'pdf')?.url).toContain('exportType=PDF');
    expect(options[0].url).toContain('period=last30days');
    expect(options[0].url).toContain('searchQuery=foo');
  });
});
