import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LogsResponseData, Pageable } from '@shared/models/logs';
import { ApiService } from '../api/api.service';
import { endpoints } from '@shared/constants/endpoints';
import { environment } from '@core/environments/environments';

@Injectable({ providedIn: 'root' })
export class LogsService {
  private readonly endpoints = endpoints.logs;
  private readonly baseUrl = environment.gatewayUrl;
  private readonly apiService = inject(ApiService);

  getLogs(params: Pageable): Observable<LogsResponseData> {
    const queryParts: string[] = [];

    if (params?.period && params.period !== 'ALL') {
      queryParts.push(`period=${params.period}`);
    }
    if (params?.searchQuery !== undefined && params.searchQuery !== '') {
      queryParts.push(`searchQuery=${params.searchQuery}`);
    }

    if (params?.pageNumber !== undefined) {
      queryParts.push(`page=${params.pageNumber}`);
    }

    if (params?.pageSize !== undefined) {
      queryParts.push(`size=${params.pageSize}`);
    }

    const queryString = queryParts.length ? `?${queryParts.join('&')}` : '';
    return this.apiService.get<LogsResponseData>(this.baseUrl, this.endpoints.getLogs(queryString));
  }

  exportLogs(params: {
    exportType: string;
    period?: string;
    searchQuery?: string;
  }): Observable<Blob> {
    const queryParts: string[] = [`exportType=${params.exportType}`];
    if (params.period) queryParts.push(`period=${params.period}`);
    if (params.searchQuery) queryParts.push(`searchQuery=${params.searchQuery}`);
    const queryString = queryParts.length ? `?${queryParts.join('&')}` : '';
    return this.apiService.get<Blob>(this.baseUrl, this.endpoints.exportLogs(queryString), {
      responseType: 'blob',
    });
  }
}
