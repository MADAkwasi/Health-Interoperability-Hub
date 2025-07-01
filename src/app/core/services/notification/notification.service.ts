import { inject, Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';
import { Observable } from 'rxjs';
import {
  NotificationSettingsRequest,
  NotificationSettingsResponse,
} from '@shared/models/notifications';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly apiService = inject(ApiService);

  public getUserNotifications(): Observable<NotificationSettingsResponse> {
    return this.apiService.get<NotificationSettingsResponse>('notifications/preferences/me');
  }

  public updateUserPreference(body: NotificationSettingsRequest[]): Observable<void> {
    return this.apiService.put('notifications/preferences', body);
  }
}
