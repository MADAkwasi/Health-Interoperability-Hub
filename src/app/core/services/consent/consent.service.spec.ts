import { TestBed } from '@angular/core/testing';
import { ConsentService } from './consent.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { environment } from '@core/environments/environments';
import { endpoints } from '@shared/constants/endpoints';
import { ConsentStatus, PageableData, SharingResponseData } from '@shared/models/consent';

describe('ConsentService', () => {
  let service: ConsentService;
  let httpMock: HttpTestingController;
  const baseUrl = environment.gatewayUrl;
  const mockSharingResponse: SharingResponseData = {
    success: true,
    message: 'Success',
    data: {
      items: [],
      totalItems: 0,
      totalPages: 0,
      currentPage: 0,
    },
    timestamp: new Date(),
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ConsentService],
    });
    service = TestBed.inject(ConsentService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getActiveSharing', () => {
    it('should fetch active sharing data', () => {
      service.getActiveSharing().subscribe((res) => {
        expect(res).toEqual(mockSharingResponse);
      });

      const req = httpMock.expectOne(`${baseUrl}/${endpoints.consents.getActiveSharing}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockSharingResponse);
    });
  });

  describe('getPendingSharing', () => {
    it('should fetch pending sharing data without params', () => {
      service.getPendingSharing({}).subscribe((res) => {
        expect(res).toEqual(mockSharingResponse);
      });

      const req = httpMock.expectOne(`${baseUrl}/${endpoints.consents.getPendingSharing('')}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockSharingResponse);
    });

    it('should fetch pending sharing data with page params', () => {
      const params: PageableData = {
        pageNumber: 1,
        pageSize: 10,
      };
      service.getPendingSharing(params).subscribe((res) => {
        expect(res).toEqual(mockSharingResponse);
      });

      const req = httpMock.expectOne(
        `${baseUrl}/${endpoints.consents.getPendingSharing('?page=1&size=10')}`,
      );
      expect(req.request.method).toBe('GET');
      req.flush(mockSharingResponse);
    });

    it('should fetch pending sharing data with only page number', () => {
      const params: PageableData = {
        pageNumber: 2,
      };
      service.getPendingSharing(params).subscribe((res) => {
        expect(res).toEqual(mockSharingResponse);
      });

      const req = httpMock.expectOne(
        `${baseUrl}/${endpoints.consents.getPendingSharing('?page=2')}`,
      );
      expect(req.request.method).toBe('GET');
      req.flush(mockSharingResponse);
    });

    it('should fetch pending sharing data with only page size', () => {
      const params: PageableData = {
        pageSize: 20,
      };
      service.getPendingSharing(params).subscribe((res) => {
        expect(res).toEqual(mockSharingResponse);
      });

      const req = httpMock.expectOne(
        `${baseUrl}/${endpoints.consents.getPendingSharing('?size=20')}`,
      );
      expect(req.request.method).toBe('GET');
      req.flush(mockSharingResponse);
    });
  });

  describe('updateSharingStatus', () => {
    it('should update sharing status', () => {
      const id = 123;
      const providerId = 'provider-456';
      const status: ConsentStatus = 'ACCEPTED';

      service.updateSharingStatus(id, providerId, status).subscribe((res) => {
        expect(res).toEqual(mockSharingResponse);
      });

      const req = httpMock.expectOne(`${baseUrl}/${endpoints.consents.updateSharingStatus(id)}`);
      expect(req.request.method).toBe('PATCH');
      expect(req.request.body).toEqual({ status, providerId });
      req.flush(mockSharingResponse);
    });
  });

  describe('clearCache', () => {
    it('should clear the cache', () => {
      service.clearCache().subscribe((res) => {
        expect(res).toBeNull();
      });

      const req = httpMock.expectOne(`${baseUrl}/${endpoints.consents.clearCache}`);
      expect(req.request.method).toBe('POST');
      req.flush(null);
    });
  });
});
