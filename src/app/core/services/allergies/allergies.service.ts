import { inject, Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';
import { endpoints } from '@shared/constants/endpoints';
import { AllergiesResponse, Allergy } from '@shared/models';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AllergiesService {
  private readonly apiService = inject(ApiService);
  private readonly endpoints = endpoints.allergies;

  getAllergies(id: string): Observable<AllergiesResponse> {
    return this.apiService.get(this.endpoints.getAllergies(id));
  }

  addAllergy(data: Allergy): Observable<Allergy> {
    return this.apiService.post(this.endpoints.addAllergy, data);
  }

  editAllergy(id: string, data: Allergy): Observable<Allergy> {
    return this.apiService.patch(this.endpoints.editAllergy(id), data);
  }

  deleteAllergy(id: string): Observable<void> {
    return this.apiService.delete(this.endpoints.deleteAllergy(id));
  }
}
