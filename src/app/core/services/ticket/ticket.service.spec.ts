import { TestBed } from '@angular/core/testing';
import { TicketService } from './ticket.service';
import { ApiService } from '../api/api.service';
import { environment } from '@core/environments/environments';
import { of, throwError } from 'rxjs';
import { endpoints } from '@shared/constants/endpoints';
import { SupportTicket } from '@shared/models/tickets';

describe('TicketService', () => {
  let service: TicketService;
  let mockApiService: jest.Mocked<Partial<ApiService>>;

  const mockTicket = {
    title: 'Test Ticket',
    description: 'Test Description',
  };

  const mockSupportTicket: SupportTicket = {
    id: 1,
    ticketNumber: 'TKT-001',
    title: 'Test Ticket',
    description: 'Test Description',
    status: 'OPEN',
    createdAt: '2023-01-01',
    updatedAt: '2023-01-02',
  };

  const baseUrl = environment.gatewayUrl;
  const endpoint = endpoints.tickets;
  const mockTicketsList = [mockSupportTicket];
  const ticketNumber = 'TKT-001';
  const ticketId = 1;

  beforeEach(() => {
    mockApiService = {
      post: jest.fn().mockReturnValue(of(mockSupportTicket)),
      get: jest.fn().mockImplementation((url: string, path: string) => {
        if (path === endpoint.getUserTickets || path === endpoint.handleTickets) {
          return of(mockTicketsList);
        }
        if (path === endpoint.getTicket(ticketNumber)) {
          return of(mockSupportTicket);
        }
        return of(mockTicketsList);
      }),
      put: jest.fn().mockReturnValue(of({})),
      delete: jest.fn().mockReturnValue(of(mockTicketsList)),
    };

    TestBed.configureTestingModule({
      providers: [
        TicketService,
        { provide: ApiService, useValue: mockApiService },
        { provide: environment, useValue: { gatewayUrl: baseUrl } },
        {
          provide: endpoints,
          useValue: {
            tickets: {
              handleTickets: 'tickets',
              getUserTickets: 'user/tickets',
              getTicket: (num: string) => `tickets/${num}`,
              updateTicketStatus: (id: number) => `tickets/${id}/status`,
            },
          },
        },
      ],
    });

    service = TestBed.inject(TicketService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('createTicket', () => {
    it('should call API post with correct parameters', () => {
      service.createTicket(mockTicket).subscribe();
      expect(mockApiService.post).toHaveBeenCalledWith(baseUrl, endpoint.handleTickets, mockTicket);
    });

    it('should return an Observable of SupportTicket', (done) => {
      service.createTicket(mockTicket).subscribe((result) => {
        expect(result).toEqual(mockSupportTicket);
        done();
      });
    });

    it('should handle error scenarios', (done) => {
      const errorResponse = new Error('Failed to create ticket');
      mockApiService.post.mockReturnValue(throwError(() => errorResponse));

      service.createTicket(mockTicket).subscribe({
        error: (err) => {
          expect(err).toEqual(errorResponse);
          done();
        },
      });
    });
  });

  describe('getUserTickets', () => {
    it('should call API get with correct parameters', () => {
      service.getUserTickets().subscribe();
      expect(mockApiService.get).toHaveBeenCalledWith(baseUrl, endpoint.getUserTickets);
    });

    it('should return an Observable of SupportTicket array', (done) => {
      service.getUserTickets().subscribe((result) => {
        expect(result).toEqual(mockTicketsList);
        done();
      });
    });

    it('should handle error scenarios', (done) => {
      const errorResponse = new Error('Failed to fetch tickets');
      mockApiService.get.mockReturnValue(throwError(() => errorResponse));

      service.getUserTickets().subscribe({
        error: (err) => {
          expect(err).toEqual(errorResponse);
          done();
        },
      });
    });
  });

  describe('getTicket', () => {
    it('should call API get with correct parameters', () => {
      service.getTicket(ticketNumber).subscribe();
      expect(mockApiService.get).toHaveBeenCalledWith(baseUrl, endpoint.getTicket(ticketNumber));
    });

    it('should return an Observable of SupportTicket', (done) => {
      service.getTicket(ticketNumber).subscribe((result) => {
        expect(result).toEqual(mockSupportTicket);
        done();
      });
    });

    it('should handle error scenarios', (done) => {
      const errorResponse = new Error('Failed to fetch ticket');
      mockApiService.get.mockReturnValue(throwError(() => errorResponse));

      service.getTicket(ticketNumber).subscribe({
        error: (err) => {
          expect(err).toEqual(errorResponse);
          done();
        },
      });
    });
  });

  describe('updateTicketStatus', () => {
    it('should call API put with correct parameters', () => {
      const status = 'CLOSED';
      service.updateTicketStatus(ticketId, status).subscribe();
      expect(mockApiService.put).toHaveBeenCalledWith(
        baseUrl,
        endpoint.updateTicketStatus(ticketId),
        {
          status,
        },
      );
    });

    it('should handle error scenarios', (done) => {
      const errorResponse = new Error('Failed to update ticket');
      mockApiService.put.mockReturnValue(throwError(() => errorResponse));

      service.updateTicketStatus(ticketId, 'CLOSED').subscribe({
        error: (err) => {
          expect(err).toEqual(errorResponse);
          done();
        },
      });
    });
  });

  describe('getAllTickets', () => {
    it('should call API get with correct parameters', () => {
      service.getAllTickets().subscribe();
      expect(mockApiService.get).toHaveBeenCalledWith(baseUrl, endpoint.handleTickets);
    });

    it('should return an Observable of SupportTicket array', (done) => {
      service.getAllTickets().subscribe((result) => {
        expect(result).toEqual(mockTicketsList);
        done();
      });
    });
  });

  describe('deleteTicket', () => {
    it('should call API delete with correct parameters', () => {
      service.deleteTicket(ticketNumber).subscribe();
      expect(mockApiService.delete).toHaveBeenCalledWith(baseUrl, endpoint.handleTickets, {
        params: { ticketNumber },
      });
    });

    it('should return an Observable of SupportTicket array', (done) => {
      service.deleteTicket(ticketNumber).subscribe((result) => {
        expect(result).toEqual(mockTicketsList);
        done();
      });
    });

    it('should handle error scenarios', (done) => {
      const errorResponse = new Error('Failed to delete ticket');
      mockApiService.delete.mockReturnValue(throwError(() => errorResponse));

      service.deleteTicket(ticketNumber).subscribe({
        error: (err) => {
          expect(err).toEqual(errorResponse);
          done();
        },
      });
    });
  });
});
