import { inject, Injectable } from '@angular/core';
import { Room } from '@shared/models/websocket';
import { Observable } from 'rxjs';
import { ApiService } from '../api/api.service';
import { endpoints } from '@shared/constants/endpoints';

@Injectable({
  providedIn: 'root',
})
export class RoomService {
  private readonly apiService = inject(ApiService);
  private readonly endpoints = endpoints.chatRoom;

  public getOrCreateRoom(targetUserId: string): Observable<Room> {
    return this.apiService.post<Room>(this.endpoints.getOrCreateRoom, { targetUserId });
  }

  public getUserRooms(): Observable<Room[]> {
    return this.apiService.get<Room[]>(this.endpoints.getUserRooms);
  }

  public getRoomDetails(roomId: string): Observable<Room> {
    return this.apiService.get<Room>(this.endpoints.getRoomDetails(roomId));
  }
}
