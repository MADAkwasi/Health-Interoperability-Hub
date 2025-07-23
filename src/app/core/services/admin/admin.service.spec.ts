import { TestBed } from '@angular/core/testing';
import { AdminService } from './admin.service';
import { ApiService } from '../api/api.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { environment } from '@core/environments/environments';
import { endpoints } from '@shared/constants/endpoints';
import { ComplainceSetting } from '@shared/models/admin';

describe('AdminService', () => {
  let service: AdminService;
  let httpMock: HttpTestingController;
  const baseUrl = environment.gatewayUrl;
  const mockSettings: ComplainceSetting = { accessExpirationInMonths: 6 };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AdminService, ApiService],
    });

    service = TestBed.inject(AdminService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getComplianceSettings', () => {
    it('should fetch compliance settings', () => {
      service.getComplianceSettings().subscribe((settings) => {
        expect(settings).toEqual(mockSettings);
      });

      const req = httpMock.expectOne(`${baseUrl}/${endpoints.admin.handleComplianceSettings}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockSettings);
    });

    it('should handle error when fetching compliance settings', () => {
      const mockError = { status: 404, statusText: 'Not Found' };

      service.getComplianceSettings().subscribe({
        next: () => fail('should have failed'),
        error: (error) => {
          expect(error.status).toEqual(mockError.status);
        },
      });

      const req = httpMock.expectOne(`${baseUrl}/${endpoints.admin.handleComplianceSettings}`);
      req.flush('Error', mockError);
    });
  });

  describe('updateComplianceSettings', () => {
    it('should update compliance settings', () => {
      const newValue = 12;
      const expectedBody = { accessExpirationInMonths: newValue };

      service.updateComplianceSettings(newValue).subscribe((settings) => {
        expect(settings).toEqual(mockSettings);
      });

      const req = httpMock.expectOne(`${baseUrl}/${endpoints.admin.handleComplianceSettings}`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(expectedBody);
      req.flush(mockSettings);
    });

    it('should handle error when updating compliance settings', () => {
      const newValue = 12;
      const mockError = { status: 400, statusText: 'Bad Request' };

      service.updateComplianceSettings(newValue).subscribe({
        next: () => fail('should have failed'),
        error: (error) => {
          expect(error.status).toEqual(mockError.status);
        },
      });

      const req = httpMock.expectOne(`${baseUrl}/${endpoints.admin.handleComplianceSettings}`);
      req.flush('Error', mockError);
    });
  });
});
