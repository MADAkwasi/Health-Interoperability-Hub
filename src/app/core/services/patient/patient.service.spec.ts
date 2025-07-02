import { TestBed } from '@angular/core/testing';
import { PatientService } from './patient.service';
import { ApiService } from '../api/api.service';
import { of } from 'rxjs';
import {
  ConsentResponse,
  ConsentStatus,
  PaginatedPatientResponse,
  PatientResponse,
} from '@shared/models/patient';

describe('PatientService', () => {
  let service: PatientService;
  let apiServiceMock: jest.Mocked<ApiService>;

  const mockPaginatedResponse: PaginatedPatientResponse = {
    content: [],
    totalElements: 0,
    page: 1,
    size: 10,
    totalPages: 1,
    last: true,
  };

  const mockPatientResponse: PatientResponse = {
    id: '1',
    email: 'test@example.com',
    firstName: 'John',
    lastName: 'Doe',
    phoneNumber: '123456789',
    dateOfBirth: '11/22/33',
    hasConsent: true,
  };

  const mockConsentResponse: ConsentResponse = {
    success: true,
    message: 'success',
    data: {
      id: 0,
      patientId: '',
      providerId: '',
      consentGiven: true,
      consentedOn: '2025-07-02T15:26:21.206Z',
      status: ConsentStatus.GRANTED,
      updatedBy: '',
    },
    timestamp: '2025-07-02T15:26:21.206Z',
  };

  beforeEach(() => {
    apiServiceMock = {
      get: jest.fn(),
      post: jest.fn(),
    } as unknown as jest.Mocked<ApiService>;

    TestBed.configureTestingModule({
      providers: [PatientService, { provide: ApiService, useValue: apiServiceMock }],
    });

    service = TestBed.inject(PatientService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAllPatients', () => {
    it('should call ApiService.get with correct endpoint', () => {
      apiServiceMock.get.mockReturnValue(of(mockPaginatedResponse));

      service.getAllPatients().subscribe((response) => {
        expect(response).toEqual(mockPaginatedResponse);
      });

      expect(apiServiceMock.get).toHaveBeenCalledWith('auth/patients');
    });
  });

  describe('getSearchPatient', () => {
    it('should call ApiService.get with correct endpoint and query', () => {
      const testQuery = 'John';
      apiServiceMock.get.mockReturnValue(of(mockPatientResponse));

      service.getPatientBySearch(testQuery).subscribe((response) => {
        expect(response).toEqual(mockPatientResponse);
      });

      expect(apiServiceMock.get).toHaveBeenCalledWith(`auth/patients/search?q=${testQuery}`);
    });
  });

  describe('getPatientById', () => {
    it('should call ApiService.get with correct endpoint and id', () => {
      const testId = '123';
      apiServiceMock.get.mockReturnValue(of(mockPatientResponse));

      service.getPatientById(testId).subscribe((response) => {
        expect(response).toEqual(mockPatientResponse);
      });

      expect(apiServiceMock.get).toHaveBeenCalledWith(`auth/patients/${testId}/summary`);
    });
  });

  describe('requestAccess', () => {
    it('should call ApiService.post with correct endpoint and payload', () => {
      const testId = '123';
      apiServiceMock.post.mockReturnValue(of(undefined));

      service.requestAccess(testId).subscribe(() => {
        expect(apiServiceMock.post).toHaveBeenCalledWith('patients/consents', { id: testId });
      });
    });
  });

  describe('getPatientConsent', () => {
    it('should call ApiService.get with correct endpoint and id', () => {
      const testId = 1;
      apiServiceMock.get.mockReturnValue(of(mockConsentResponse));

      service.getPatientConsent(testId).subscribe((response) => {
        expect(response).toEqual(mockConsentResponse);
      });

      expect(apiServiceMock.get).toHaveBeenCalledWith(`patients/consents/${testId}`);
    });
  });
});
