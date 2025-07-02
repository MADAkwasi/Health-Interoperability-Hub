import { inject, Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';
import { Observable } from 'rxjs';
import {
  NotificationSettingsRequest,
  NotificationSettingsResponse,
} from '@shared/models/notifications';
import { endpoints } from '@shared/constants/endpoints';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly apiService = inject(ApiService);
  private readonly endpoints = endpoints.notification;

  public getUserNotifications(): Observable<NotificationSettingsResponse> {
    return this.apiService.get<NotificationSettingsResponse>(this.endpoints.getUserPreferences);
  }

  public updateUserPreference(body: NotificationSettingsRequest[]): Observable<void> {
    return this.apiService.put(this.endpoints.updateUserPreferences, body);
  }
}
