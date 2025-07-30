import { inject, Injectable } from '@angular/core';
import { environment } from '@core/environments/environments';
import { endpoints } from '@shared/constants/endpoints';
import { ApiService } from '../api/api.service';
import {
  EmergencyAccess,
  EmergencyAccessResponse,
  EmergencyAccessSettings,
  EmergencyAccessSettingsResponse,
} from '@shared/models/emmergencyAccess';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EmergencyInformationService {
  private readonly endpoints = endpoints.emergencyInfo;
  private readonly baseUrl = environment.gatewayUrl;
  private readonly apiService = inject(ApiService);

  getEmergencyAccess(): Observable<EmergencyAccessResponse> {
    return this.apiService.get<EmergencyAccessResponse>(
      this.baseUrl,
      this.endpoints.emergencyAccess,
    );
  }

  getEmergencyAccessSettings(): Observable<EmergencyAccessSettingsResponse> {
    return this.apiService.get<EmergencyAccessSettingsResponse>(
      this.baseUrl,
      this.endpoints.emergencyAccessSettings,
    );
  }

  updateEmergencyAccessSettings(
    data: EmergencyAccessSettings,
  ): Observable<EmergencyAccessSettingsResponse> {
    return this.apiService.put<EmergencyAccessSettingsResponse>(
      this.baseUrl,
      this.endpoints.emergencyAccessSettings,
      data,
    );
  }

  updateEmergencyInfo(id: number, data: EmergencyAccess): Observable<EmergencyAccessResponse> {
    return this.apiService.put<EmergencyAccessResponse>(
      this.baseUrl,
      this.endpoints.updateEmergencyInfo(id),
      data,
    );
  }

  createEmergencyInfo(data: EmergencyAccess): Observable<EmergencyAccessResponse> {
    return this.apiService.post<EmergencyAccessResponse>(
      this.baseUrl,
      this.endpoints.emergencyAccess,
      data,
    );
  }
}
