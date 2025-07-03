import { inject, Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';
import { Observable } from 'rxjs';
import { ConsentResponse, PaginatedPatientResponse, PatientResponse } from '@shared/models/patient';
import { endpoints } from '@shared/constants/endpoints';

@Injectable({ providedIn: 'root' })
export class PatientService {
  private readonly apiService = inject(ApiService);
  private readonly endpoitns = endpoints.patients;

  public getAllPatients(
    query?: string,
    page?: number,
    size?: number,
    ageRange?: string,
    gender?: string,
    lastUpdatedAfter?: string,
  ): Observable<PaginatedPatientResponse> {
    return this.apiService.get<PaginatedPatientResponse>(
      this.endpoitns.getAll(query, page, size, ageRange, gender, lastUpdatedAfter),
    );
  }

  public getPatientById(id: string): Observable<PatientResponse> {
    return this.apiService.get<PatientResponse>(this.endpoitns.getById(id));
  }

  public requestAccess(patientId: string): Observable<void> {
    return this.apiService.post(this.endpoitns.requestAccess, { patientId });
  }

  public getPatientConsent(id: number): Observable<ConsentResponse> {
    return this.apiService.get<ConsentResponse>(this.endpoitns.getConsent(id));
  }
}
