import { inject, Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';
import { Observable } from 'rxjs';
import {
  ConsentResponse,
  PaginatedPatientNoteResponse,
  PaginatedPatientResponse,
  PaginatedPatientVisitResponse,
  PatientDetails,
  PatientNoteResponse,
  PatientVisitResponse,
  PatientVisitsResponse,
  RecentActivities,
} from '@shared/models/patient';
import { endpoints } from '@shared/constants/endpoints';
import { environment } from '@core/environments/environments';

@Injectable({ providedIn: 'root' })
export class PatientService {
  private readonly apiService = inject(ApiService);
  private readonly endpoints = endpoints.patients;
  private readonly baseUrl = environment.gatewayUrl;

  public getAllPatients(
    query?: string,
    page?: number,
    size?: number,
    ageRange?: string,
    gender?: string,
    lastUpdatedAfter?: string,
  ): Observable<PaginatedPatientResponse> {
    return this.apiService.get<PaginatedPatientResponse>(
      this.baseUrl,
      this.endpoints.getAll(query, page, size, ageRange, gender, lastUpdatedAfter),
    );
  }

  public getPatientById(id: string): Observable<PatientDetails> {
    return this.apiService.get<PatientDetails>(this.baseUrl, this.endpoints.getById(id));
  }

  public requestAccess(patientId: string): Observable<ConsentResponse> {
    return this.apiService.post(this.baseUrl, this.endpoints.requestAccess, { patientId });
  }

  public getPatientConsent(id: number): Observable<ConsentResponse> {
    return this.apiService.get<ConsentResponse>(this.baseUrl, this.endpoints.getConsent(id));
  }

  public getPatientNotes(): Observable<PaginatedPatientNoteResponse> {
    return this.apiService.get<PaginatedPatientNoteResponse>(
      this.baseUrl,
      this.endpoints.handleNotes,
    );
  }

  public postPatientNotes(title: string, content: string): Observable<PatientNoteResponse> {
    return this.apiService.post<PatientNoteResponse>(this.baseUrl, this.endpoints.handleNotes, {
      title,
      content,
    });
  }

  public deletePatientNotes(id: string): Observable<void> {
    return this.apiService.delete<void>(this.baseUrl, this.endpoints.deleteNotes(id));
  }

  public providerGetPatientVisits(patientId: string): Observable<PaginatedPatientVisitResponse> {
    return this.apiService.get<PaginatedPatientVisitResponse>(
      this.baseUrl,
      this.endpoints.providerGetPatientVisits(patientId),
    );
  }

  public getPatientVisits(): Observable<PaginatedPatientVisitResponse> {
    return this.apiService.get<PaginatedPatientVisitResponse>(
      this.baseUrl,
      this.endpoints.getPatientVisits,
    );
  }

  public postPatientVisits(
    purpose: string,
    visitDate: string,
    notes: string,
    patientId: string,
  ): Observable<PatientVisitResponse> {
    return this.apiService.post<PatientVisitResponse>(this.baseUrl, this.endpoints.postVisits, {
      purpose,
      visitDate,
      notes,
      patientId,
    });
  }

  public getUpcomingPatientVisits(): Observable<PatientVisitsResponse> {
    return this.apiService.get<PatientVisitsResponse>(
      this.baseUrl,
      this.endpoints.getUpcomingVisits,
    );
  }

  public getRecentActivities(): Observable<RecentActivities[]> {
    return this.apiService.get<RecentActivities[]>(
      this.baseUrl,
      this.endpoints.getRecentActivities,
    );
  }
}
