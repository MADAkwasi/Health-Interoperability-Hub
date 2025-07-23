import { TestBed } from '@angular/core/testing';
import { LogsService } from './logs.service';
import { ApiService } from '../api/api.service';
import { of } from 'rxjs';

const mockApiService = {
  get: jest.fn(),
};

jest.mock('../api/api.service');

jest.mock('@shared/constants/endpoints', () => ({
  endpoints: {
    logs: {
      getLogs: jest.fn((query: string) => `audit/logs${query}`),
      exportLogs: jest.fn((query: string) => `audit/logs/export${query}`),
    },
  },
}));

jest.mock('@core/environments/environments', () => ({
  environment: { gatewayUrl: 'http://test.api' },
}));

// Re-import after jest.mock so the mocks are used
import { endpoints } from '@shared/constants/endpoints';

describe('LogsService', () => {
  let service: LogsService;
  let logsEndpoints: { getLogs: jest.Mock; exportLogs: jest.Mock };

  beforeEach(() => {
    jest.clearAllMocks();
    TestBed.configureTestingModule({
      providers: [LogsService, { provide: ApiService, useValue: mockApiService }],
    });
    service = TestBed.inject(LogsService);
    logsEndpoints = {
      getLogs: endpoints.logs.getLogs as jest.Mock,
      exportLogs: endpoints.logs.exportLogs as jest.Mock,
    };
  });

  describe('getLogs', () => {
    it('should call ApiService.get with all params', () => {
      mockApiService.get.mockReturnValue(
        of({ content: [], pageable: {}, totalElements: 0, totalPages: 0 }),
      );
      service
        .getLogs({ period: 'last30days', searchQuery: 'foo', pageNumber: 2, pageSize: 10 })
        .subscribe();
      expect(logsEndpoints['getLogs']).toHaveBeenCalledWith(
        '?period=last30days&searchQuery=foo&page=2&size=10',
      );
      expect(mockApiService.get).toHaveBeenCalledWith(
        'http://test.api',
        'audit/logs?period=last30days&searchQuery=foo&page=2&size=10',
      );
    });

    it('should omit period if period is ALL', () => {
      service
        .getLogs({ period: 'ALL', searchQuery: 'bar', pageNumber: 1, pageSize: 5 })
        .subscribe();
      expect(logsEndpoints['getLogs']).toHaveBeenCalledWith('?searchQuery=bar&page=1&size=5');
    });

    it('should omit searchQuery if undefined or empty', () => {
      service.getLogs({ period: 'last7days', pageNumber: 0, pageSize: 20 }).subscribe();
      expect(logsEndpoints['getLogs']).toHaveBeenCalledWith('?period=last7days&page=0&size=20');
      service
        .getLogs({ period: 'last7days', searchQuery: '', pageNumber: 0, pageSize: 20 })
        .subscribe();
      expect(logsEndpoints['getLogs']).toHaveBeenCalledWith('?period=last7days&page=0&size=20');
    });

    it('should omit pageNumber and pageSize if undefined', () => {
      service.getLogs({ period: 'last7days', searchQuery: 'baz' }).subscribe();
      expect(logsEndpoints['getLogs']).toHaveBeenCalledWith('?period=last7days&searchQuery=baz');
    });

    it('should call with empty query string if no params', () => {
      service.getLogs({}).subscribe();
      expect(logsEndpoints['getLogs']).toHaveBeenCalledWith('');
      expect(mockApiService.get).toHaveBeenCalledWith('http://test.api', 'audit/logs');
    });
  });

  describe('exportLogs', () => {
    it('should call ApiService.get with all params and responseType blob', () => {
      mockApiService.get.mockReturnValue(of(new Blob()));
      service
        .exportLogs({ exportType: 'PDF', period: 'last30days', searchQuery: 'audit' })
        .subscribe();
      expect(logsEndpoints['exportLogs']).toHaveBeenCalledWith(
        '?exportType=PDF&period=last30days&searchQuery=audit',
      );
      expect(mockApiService.get).toHaveBeenCalledWith(
        'http://test.api',
        'audit/logs/export?exportType=PDF&period=last30days&searchQuery=audit',
        { responseType: 'blob' },
      );
    });

    it('should omit period and searchQuery if not provided', () => {
      service.exportLogs({ exportType: 'CSV' }).subscribe();
      expect(logsEndpoints['exportLogs']).toHaveBeenCalledWith('?exportType=CSV');
      expect(mockApiService.get).toHaveBeenCalledWith(
        'http://test.api',
        'audit/logs/export?exportType=CSV',
        { responseType: 'blob' },
      );
    });
  });
});
