import { inject, Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';
import { Observable } from 'rxjs';
import { environment } from '@core/environments/environments';
import { endpoints } from '@shared/constants/endpoints';
import {
  AuthenticationPolicy,
  AuthenticationPolicyResponse,
  ComplainceSetting,
} from '@shared/models/admin';
import { DeidentificationConfig, DeIdentificationResponse } from '@shared/models/de-identification';

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  private readonly apiService = inject(ApiService);
  private readonly baseUrl = environment.gatewayUrl;
  private readonly endpoints = endpoints.admin;

  public getComplianceSettings(): Observable<ComplainceSetting> {
    return this.apiService.get<ComplainceSetting>(
      this.baseUrl,
      this.endpoints.handleComplianceSettings,
    );
  }

  public updateComplianceSettings(accessExpirationInMonths: number): Observable<ComplainceSetting> {
    return this.apiService.put<ComplainceSetting>(
      this.baseUrl,
      this.endpoints.handleComplianceSettings,
      { accessExpirationInMonths },
    );
  }

  public getDeIdentificationSettings(): Observable<DeIdentificationResponse> {
    return this.apiService.get<DeIdentificationResponse>(
      this.baseUrl,
      this.endpoints.handleDeIdentificationSettings,
    );
  }

  public updateDeIdentificationSettings(deidentificationConfig: {
    deidentificationConfig: DeidentificationConfig;
  }): Observable<DeIdentificationResponse> {
    return this.apiService.put<DeIdentificationResponse>(
      this.baseUrl,
      this.endpoints.handleDeIdentificationSettings,
      deidentificationConfig,
    );
  }

  public getAuthenticationPolicies(): Observable<AuthenticationPolicyResponse> {
    return this.apiService.get<AuthenticationPolicyResponse>(
      this.baseUrl,
      this.endpoints.handleAuthenticationPolicies,
    );
  }

  public updateAuthenticationPolicies(
    authenticationPolicy: AuthenticationPolicy,
  ): Observable<AuthenticationPolicy> {
    return this.apiService.put<AuthenticationPolicy>(
      this.baseUrl,
      this.endpoints.handleAuthenticationPolicies,
      authenticationPolicy,
    );
  }
}
