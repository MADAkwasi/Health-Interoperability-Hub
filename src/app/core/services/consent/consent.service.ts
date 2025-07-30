import { inject, Injectable } from '@angular/core';
import { environment } from '@core/environments/environments';
import { endpoints } from '@shared/constants/endpoints';
import { ApiService } from '../api/api.service';
import { ConsentStatus, PageableData, SharingResponseData } from '@shared/models/consent';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ConsentService {
  private readonly endpoints = endpoints.consents;
  private readonly baseUrl = environment.gatewayUrl;
  private readonly apiService = inject(ApiService);

  public getActiveSharing(): Observable<SharingResponseData> {
    return this.apiService.get<SharingResponseData>(this.baseUrl, this.endpoints.getActiveSharing);
  }

  public getPendingSharing(params: PageableData): Observable<SharingResponseData> {
    const queryParts: string[] = [];

    if (params?.pageNumber !== undefined) {
      queryParts.push(`page=${params.pageNumber}`);
    }

    if (params?.pageSize !== undefined) {
      queryParts.push(`size=${params.pageSize}`);
    }

    const queryString = queryParts.length ? `?${queryParts.join('&')}` : '';
    return this.apiService.get<SharingResponseData>(
      this.baseUrl,
      this.endpoints.getPendingSharing(queryString),
    );
  }

  public updateSharingStatus(
    id: number,
    providerId: string,
    status: ConsentStatus,
  ): Observable<SharingResponseData> {
    return this.apiService.patch<SharingResponseData>(
      this.baseUrl,
      this.endpoints.updateSharingStatus(id),
      {
        status,
        providerId,
      },
    );
  }

  public clearCache(): Observable<void> {
    return this.apiService.post(this.baseUrl, this.endpoints.clearCache);
  }
}
