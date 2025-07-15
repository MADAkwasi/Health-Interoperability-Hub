import { inject, Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';
import { endpoints } from '@shared/constants/endpoints';
import { Condition, ConditionsResponse } from '@shared/models';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ConditionsService {
  private readonly apiService = inject(ApiService);
  private readonly endpoints = endpoints.conditions;

  getConditions(id: string): Observable<ConditionsResponse> {
    return this.apiService.get(this.endpoints.getConditions(id));
  }

  addCondition(data: Condition): Observable<Condition> {
    return this.apiService.post(this.endpoints.addCondition, data);
  }

  editCondition(data: Condition, id: string): Observable<Condition> {
    return this.apiService.patch(this.endpoints.editCondition(id), data);
  }

  deleteCondition(id: string): Observable<void> {
    return this.apiService.delete(this.endpoints.deleteCondition(id));
  }
}
