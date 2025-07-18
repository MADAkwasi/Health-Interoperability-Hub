import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LogsResponse, Pageable } from '@shared/models/logs';
import { ApiService } from '../api/api.service';
import { endpoints } from '@shared/constants/endpoints';
import { environment } from '@core/environments/environments';

@Injectable({ providedIn: 'root' })
export class LogsService {
  private readonly endpoints = endpoints.logs;
  private readonly baseUrl = environment.gatewayUrl;
  private readonly apiService = inject(ApiService);

  getLogs(params: Pageable): Observable<LogsResponse> {
    const queryParts: string[] = [];

    if (params?.date && params.date !== 'ALL') {
      queryParts.push(`date=${params.date}`);
    }
    if (params?.search !== undefined && params.search !== '') {
      queryParts.push(`search=${params.search}`);
    }

    if (params?.pageNumber !== undefined) {
      queryParts.push(`page=${params.pageNumber}`);
    }

    if (params?.pageSize !== undefined) {
      queryParts.push(`size=${params.pageSize}`);
    }

    const queryString = queryParts.length ? `?${queryParts.join('&')}` : '';
    return this.apiService.get<LogsResponse>(this.baseUrl, this.endpoints.getLogs(queryString));
  }
}
