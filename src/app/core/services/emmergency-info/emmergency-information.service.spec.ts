import { TestBed } from '@angular/core/testing';
import { EmergencyInformationService } from './emmergency-information.service';
import { ApiService } from '../api/api.service';
import { environment } from '@core/environments/environments';
import { endpoints } from '@shared/constants/endpoints';
import {
  EmergencyAccess,
  EmergencyAccessResponse,
  EmergencyAccessSettingsResponse,
} from '@shared/models/emmergencyAccess';
import { of, throwError } from 'rxjs';

jest.mock('../api/api.service');

describe('EmergencyInformationService', () => {
  let service: EmergencyInformationService;
  let apiService: jest.Mocked<ApiService>;

  const mockEmergencyAccess: EmergencyAccess = {
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
    emailAddress: 'john.doe@example.com',
    phoneNumber: '1234567890',
    role: 'Family',
    gender: 'Male',
    homeAddress: '123 Main St',
  };

  const mockEmergencyAccessResponse: EmergencyAccessResponse = {
    success: true,
    message: 'Fetched successfully',
    data: [mockEmergencyAccess],
  };

  const mockEmergencySettingsResponse: EmergencyAccessSettingsResponse = {
    success: true,
    message: 'Fetched successfully',
    data: {
      emergencyAccessEnabled: true,
      includeContactInfo: true,
      includeMedicalHistory: false,
      includeMedications: true,
      includeAllergies: false,
    },
    timestamp: new Date().toISOString(),
  };

  beforeEach(() => {
    apiService = {
      get: jest.fn(),
      post: jest.fn(),
      put: jest.fn(),
    } as unknown as jest.Mocked<ApiService>;

    TestBed.configureTestingModule({
      providers: [EmergencyInformationService, { provide: ApiService, useValue: apiService }],
    });
    service = TestBed.inject(EmergencyInformationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call ApiService.get with correct parameters for getEmergencyAccess', () => {
    apiService.get.mockReturnValue(of(mockEmergencyAccessResponse));

    service['getEmergencyAccess']().subscribe((response) => {
      expect(response).toEqual(mockEmergencyAccessResponse);
    });

    expect(apiService.get).toHaveBeenCalledWith(
      environment.gatewayUrl,
      endpoints.emergencyInfo.emergencyAccess,
    );
  });

  it('should handle error in getEmergencyAccess', () => {
    const errorMessage = 'Fetch error';
    apiService.get.mockReturnValue(throwError(() => new Error(errorMessage)));

    service['getEmergencyAccess']().subscribe({
      error: (error) => {
        expect(error.message).toBe(errorMessage);
      },
    });

    expect(apiService.get).toHaveBeenCalledWith(
      environment.gatewayUrl,
      endpoints.emergencyInfo.emergencyAccess,
    );
  });

  it('should call ApiService.get with correct parameters for getEmergencyAccessSettings', () => {
    apiService.get.mockReturnValue(of(mockEmergencySettingsResponse));

    service['getEmergencyAccessSettings']().subscribe((response) => {
      expect(response).toEqual(mockEmergencySettingsResponse);
    });

    expect(apiService.get).toHaveBeenCalledWith(
      environment.gatewayUrl,
      endpoints.emergencyInfo.emergencyAccessSettings,
    );
  });

  it('should handle error in getEmergencyAccessSettings', () => {
    const errorMessage = 'Settings fetch error';
    apiService.get.mockReturnValue(throwError(() => new Error(errorMessage)));

    service['getEmergencyAccessSettings']().subscribe({
      error: (error) => {
        expect(error.message).toBe(errorMessage);
      },
    });

    expect(apiService.get).toHaveBeenCalledWith(
      environment.gatewayUrl,
      endpoints.emergencyInfo.emergencyAccessSettings,
    );
  });

  it('should call ApiService.put with correct parameters for updateEmergencyAccessSettings', () => {
    const settingsData = mockEmergencySettingsResponse.data;
    apiService.put.mockReturnValue(of(mockEmergencyAccessResponse));

    service['updateEmergencyAccessSettings'](settingsData).subscribe((response) => {
      expect(response).toEqual(mockEmergencyAccessResponse);
    });

    expect(apiService.put).toHaveBeenCalledWith(
      environment.gatewayUrl,
      endpoints.emergencyInfo.emergencyAccessSettings,
      settingsData,
    );
  });

  it('should handle error in updateEmergencyAccessSettings', () => {
    const settingsData = mockEmergencySettingsResponse.data;
    const errorMessage = 'Update settings error';
    apiService.put.mockReturnValue(throwError(() => new Error(errorMessage)));

    service['updateEmergencyAccessSettings'](settingsData).subscribe({
      error: (error) => {
        expect(error.message).toBe(errorMessage);
      },
    });

    expect(apiService.put).toHaveBeenCalledWith(
      environment.gatewayUrl,
      endpoints.emergencyInfo.emergencyAccessSettings,
      settingsData,
    );
  });

  it('should call ApiService.put with correct parameters for updateEmergencyInfo', () => {
    const id = 1;
    apiService.put.mockReturnValue(of(mockEmergencyAccessResponse));

    service['updateEmergencyInfo'](id, mockEmergencyAccess).subscribe((response) => {
      expect(response).toEqual(mockEmergencyAccessResponse);
    });

    expect(apiService.put).toHaveBeenCalledWith(
      environment.gatewayUrl,
      endpoints.emergencyInfo.updateEmergencyInfo(id),
      mockEmergencyAccess,
    );
  });

  it('should handle error in updateEmergencyInfo', () => {
    const id = 1;
    const errorMessage = 'Update info error';
    apiService.put.mockReturnValue(throwError(() => new Error(errorMessage)));

    service['updateEmergencyInfo'](id, mockEmergencyAccess).subscribe({
      error: (error) => {
        expect(error.message).toBe(errorMessage);
      },
    });

    expect(apiService.put).toHaveBeenCalledWith(
      environment.gatewayUrl,
      endpoints.emergencyInfo.updateEmergencyInfo(id),
      mockEmergencyAccess,
    );
  });

  it('should call ApiService.post with correct parameters for createEmergencyInfo', () => {
    apiService.post.mockReturnValue(of(mockEmergencyAccessResponse));

    service['createEmergencyInfo'](mockEmergencyAccess).subscribe((response) => {
      expect(response).toEqual(mockEmergencyAccessResponse);
    });

    expect(apiService.post).toHaveBeenCalledWith(
      environment.gatewayUrl,
      endpoints.emergencyInfo.emergencyAccess,
      mockEmergencyAccess,
    );
  });

  it('should handle error in createEmergencyInfo', () => {
    const errorMessage = 'Create error';
    apiService.post.mockReturnValue(throwError(() => new Error(errorMessage)));

    service['createEmergencyInfo'](mockEmergencyAccess).subscribe({
      error: (error) => {
        expect(error.message).toBe(errorMessage);
      },
    });

    expect(apiService.post).toHaveBeenCalledWith(
      environment.gatewayUrl,
      endpoints.emergencyInfo.emergencyAccess,
      mockEmergencyAccess,
    );
  });
});
