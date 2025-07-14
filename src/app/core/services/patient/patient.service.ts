import { inject, Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';
import { Observable } from 'rxjs';
import {
  ConsentResponse,
  PaginatedPatientNoteResponse,
  PaginatedPatientResponse,
  PatientDetails,
} from '@shared/models/patient';
import { endpoints } from '@shared/constants/endpoints';

@Injectable({ providedIn: 'root' })
export class PatientService {
  private readonly apiService = inject(ApiService);
  private readonly endpoints = endpoints.patients;

  public getAllPatients(
    query?: string,
    page?: number,
    size?: number,
    ageRange?: string,
    gender?: string,
    lastUpdatedAfter?: string,
  ): Observable<PaginatedPatientResponse> {
    return this.apiService.get<PaginatedPatientResponse>(
      this.endpoints.getAll(query, page, size, ageRange, gender, lastUpdatedAfter),
    );
  }

  public getPatientById(id: string): Observable<PatientDetails> {
    return this.apiService.get<PatientDetails>(this.endpoints.getById(id));
  }

  public requestAccess(patientId: string): Observable<void> {
    return this.apiService.post(this.endpoints.requestAccess, { patientId });
  }

  public getPatientConsent(id: number): Observable<ConsentResponse> {
    return this.apiService.get<ConsentResponse>(this.endpoints.getConsent(id));
  }

  public getPatientNotes(): Observable<PaginatedPatientNoteResponse> {
    return this.apiService.get<PaginatedPatientNoteResponse>(this.endpoints.handleNotes);
  }

  public postPatientNotes(title: string, content: string): Observable<void> {
    return this.apiService.post(this.endpoints.handleNotes, { title, content });
  }
}
