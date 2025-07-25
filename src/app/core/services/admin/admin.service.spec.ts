import { TestBed } from '@angular/core/testing';
import { AdminService } from './admin.service';
import { ApiService } from '../api/api.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { environment } from '@core/environments/environments';
import { endpoints } from '@shared/constants/endpoints';
import {
  ComplainceSetting,
  AuthenticationPolicy,
  AuthenticationPolicyResponse,
} from '@shared/models/admin';
import { DeidentificationConfig, DeIdentificationResponse } from '@shared/models/de-identification';

describe('AdminService', () => {
  let service: AdminService;
  let httpMock: HttpTestingController;
  const baseUrl = environment.gatewayUrl;

  // Mock data
  const mockSettings: ComplainceSetting = { accessExpirationInMonths: 6 };
  const mockDeIdConfig: DeidentificationConfig = {
    maskingCharacter: '*',
    maskingLength: 3,
    // ... other properties
  };
  const mockDeIdResponse: DeIdentificationResponse = {
    success: true,
    data: mockDeIdConfig,
  };
  const mockAuthPolicy: AuthenticationPolicy = {
    passwordExpirationInDays: 90,
    maxFailedAttempts: 5,
  };
  const mockAuthPolicyResponse: AuthenticationPolicyResponse = {
    success: true,
    data: mockAuthPolicy,
  };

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

  describe('Compliance Settings', () => {
    it('should fetch compliance settings', () => {
      service.getComplianceSettings().subscribe((settings) => {
        expect(settings).toEqual(mockSettings);
      });

      const req = httpMock.expectOne(`${baseUrl}/${endpoints.admin.handleComplianceSettings}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockSettings);
    });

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
  });

  describe('De-Identification Settings', () => {
    it('should fetch de-identification settings', () => {
      service.getDeIdentificationSettings().subscribe((response) => {
        expect(response).toEqual(mockDeIdResponse);
      });

      const req = httpMock.expectOne(
        `${baseUrl}/${endpoints.admin.handleDeIdentificationSettings}`,
      );
      expect(req.request.method).toBe('GET');
      req.flush(mockDeIdResponse);
    });

    it('should update de-identification settings', () => {
      service.updateDeIdentificationSettings(mockDeIdConfig).subscribe((response) => {
        expect(response).toEqual(mockDeIdResponse);
      });

      const req = httpMock.expectOne(
        `${baseUrl}/${endpoints.admin.handleDeIdentificationSettings}`,
      );
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(mockDeIdConfig);
      req.flush(mockDeIdResponse);
    });
  });

  describe('Authentication Policies', () => {
    it('should fetch authentication policies', () => {
      service.getAuthenticationPolicies().subscribe((response) => {
        expect(response).toEqual(mockAuthPolicyResponse);
      });

      const req = httpMock.expectOne(`${baseUrl}/${endpoints.admin.handleAuthenticationPolicies}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockAuthPolicyResponse);
    });

    it('should update authentication policies', () => {
      service.updateAuthenticationPolicies(mockAuthPolicy).subscribe((response) => {
        expect(response).toEqual(mockAuthPolicy);
      });

      const req = httpMock.expectOne(`${baseUrl}/${endpoints.admin.handleAuthenticationPolicies}`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(mockAuthPolicy);
      req.flush(mockAuthPolicy);
    });
  });

  describe('Error Handling', () => {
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

    it('should handle error when updating de-identification settings', () => {
      const mockError = { status: 400, statusText: 'Bad Request' };

      service.updateDeIdentificationSettings(mockDeIdConfig).subscribe({
        next: () => fail('should have failed'),
        error: (error) => {
          expect(error.status).toEqual(mockError.status);
        },
      });

      const req = httpMock.expectOne(
        `${baseUrl}/${endpoints.admin.handleDeIdentificationSettings}`,
      );
      req.flush('Error', mockError);
    });

    it('should handle error when fetching authentication policies', () => {
      const mockError = { status: 500, statusText: 'Server Error' };

      service.getAuthenticationPolicies().subscribe({
        next: () => fail('should have failed'),
        error: (error) => {
          expect(error.status).toEqual(mockError.status);
        },
      });

      const req = httpMock.expectOne(`${baseUrl}/${endpoints.admin.handleAuthenticationPolicies}`);
      req.flush('Error', mockError);
    });
  });
});
