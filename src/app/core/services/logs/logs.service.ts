import { inject, Injectable } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LogEntry } from '@shared/models/logs';
import { ApiService } from '../api/api.service';
import { endpoints } from '@shared/constants/endpoints';
import { environment } from '@core/environments/environments';

export interface LogsResponse {
  content: LogEntry[];
  totalElements: number;
  totalPages: number;
}

@Injectable({ providedIn: 'root' })
export class LogsService {
  private readonly endpoints = endpoints.allergies;
  private readonly baseUrl = environment.gatewayUrl;
  private readonly apiService = inject(ApiService);

  getLogs(params: Record<string, string | number | boolean>): Observable<LogsResponse> {
    let httpParams = new HttpParams();
    Object.entries(params).forEach(([key, value]) => {
      httpParams = httpParams.set(key, String(value));
    });
    return this.apiService.get<LogsResponse>(`${this.baseUrl}`, endpoints.allergies.addAllergy);
  }
}
