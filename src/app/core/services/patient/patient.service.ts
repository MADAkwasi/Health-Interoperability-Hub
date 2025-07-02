import { inject, Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';
import { Observable } from 'rxjs';
import { ConsentResponse, PaginatedPatientResponse, PatientResponse } from '@shared/models/patient';

@Injectable({ providedIn: 'root' })
export class PatientService {
  private readonly apiService = inject(ApiService);

  public getAllPatients(): Observable<PaginatedPatientResponse> {
    return this.apiService.get<PaginatedPatientResponse>('auth/patients');
  }

  public getPatientBySearch(query: string): Observable<PaginatedPatientResponse> {
    return this.apiService.get<PaginatedPatientResponse>(`auth/patients/search?q=${query}`);
  }

  public getPatientById(id: string): Observable<PatientResponse> {
    return this.apiService.get<PatientResponse>(`patients/${id}/summary`);
  }

  public requestAccess(id: string): Observable<void> {
    return this.apiService.post('patients/consents', { id });
  }

  public getPatientConsent(id: number): Observable<ConsentResponse> {
    return this.apiService.get<ConsentResponse>(`patients/consents/${id}`);
  }
}
