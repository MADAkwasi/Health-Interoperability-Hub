import { inject, Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';
import { Observable } from 'rxjs';
import { environment } from '@core/environments/environments';
import { endpoints } from '@shared/constants/endpoints';
import { ComplainceSetting } from '@shared/models/admin';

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
}
