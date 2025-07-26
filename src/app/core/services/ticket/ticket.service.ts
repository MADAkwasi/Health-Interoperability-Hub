import { inject, Injectable } from '@angular/core';
import { ApiService } from '../api/api.service';
import { environment } from '@core/environments/environments';
import { Observable } from 'rxjs';
import { SupportTicket } from '@shared/models/tickets';
import { endpoints } from '@shared/constants/endpoints';

@Injectable({ providedIn: 'root' })
export class TicketService {
  private readonly apiService = inject(ApiService);
  private readonly baseUrl = environment.gatewayUrl;
  private readonly endpoints = endpoints.tickets;

  public createTicket(ticket: { title: string; description: string }): Observable<SupportTicket> {
    return this.apiService.post<SupportTicket>(this.baseUrl, this.endpoints.handleTickets, ticket);
  }

  public getUserTickets(): Observable<SupportTicket[]> {
    return this.apiService.get<SupportTicket[]>(this.baseUrl, this.endpoints.getUserTickets);
  }

  public getTicket(ticketNumber: string): Observable<SupportTicket> {
    return this.apiService.get<SupportTicket>(this.baseUrl, this.endpoints.getTicket(ticketNumber));
  }

  public updateTicketStatus(ticketId: number, status: SupportTicket['status']): Observable<void> {
    return this.apiService.put<void>(this.baseUrl, this.endpoints.updateTicketStatus(ticketId), {
      status,
    });
  }

  public getAllTickets(): Observable<SupportTicket[]> {
    return this.apiService.get<SupportTicket[]>(this.baseUrl, this.endpoints.handleTickets);
  }

  public deleteTicket(ticketNumber: string): Observable<SupportTicket[]> {
    return this.apiService.delete(this.baseUrl, this.endpoints.handleTickets, {
      params: { ticketNumber },
    });
  }
}
