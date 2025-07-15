import { Injectable, inject } from '@angular/core';
import { ApiService } from '../api/api.service';
import { endpoints } from '@shared/constants/endpoints';
import { LabResultsResponse } from '@shared/models/labResults';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LabResultsService {
  private readonly apiService = inject(ApiService);
  private readonly endpoints = endpoints.labResults;

  getLabResults(id: string): Observable<LabResultsResponse> {
    return this.apiService['get']<LabResultsResponse>(`${this.endpoints.getLabResults(id)}`);
  }
}
