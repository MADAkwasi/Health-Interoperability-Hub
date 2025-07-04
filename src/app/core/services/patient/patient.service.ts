import { inject, Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';
import { Observable } from 'rxjs';
import {
  ConsentResponse,
  PaginatedPatientResponse,
  PatientDetails,
  PatientNote,
} from '@shared/models/patient';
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

  public getPatientById(id: string): Observable<PatientDetails> {
    return this.apiService.get<PatientDetails>(this.endpoitns.getById(id));
  }

  public requestAccess(patientId: string): Observable<void> {
    return this.apiService.post(this.endpoitns.requestAccess, { patientId });
  }

  public getPatientConsent(id: number): Observable<ConsentResponse> {
    return this.apiService.get<ConsentResponse>(this.endpoitns.getConsent(id));
  }

  public getPatientNotes(): Observable<PatientNote> {
    return this.apiService.get<PatientNote>(this.endpoitns.getNotes);
  }
}
