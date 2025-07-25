/* eslint-disable @typescript-eslint/no-explicit-any */
import { TestBed } from '@angular/core/testing';
import { TicketService } from './ticket.service';
import { ApiService } from '../api/api.service';
import { environment } from '@core/environments/environments';
import { of, throwError } from 'rxjs';
import { endpoints } from '@shared/constants/endpoints';

describe('TicketService', () => {
  let service: TicketService;
  let mockApiService: jest.Mocked<Partial<ApiService>>;

  const mockTicket = {
    title: 'Test Ticket',
    description: 'Test Description',
  };

  const mockSupportTicket: any = {
    id: '1',
    title: 'Test Ticket',
    description: 'Test Description',
    status: 'open',
    createdAt: '2023-01-01',
  };

  const baseUrl = environment.gatewayUrl;
  const endpoint = endpoints.tickets;

  const mockTicketsList = [mockSupportTicket];

  beforeEach(() => {
    mockApiService = {
      post: jest.fn().mockReturnValue(of(mockSupportTicket)),
      get: jest.fn().mockReturnValue(of(mockTicketsList)),
    };

    TestBed.configureTestingModule({
      providers: [
        TicketService,
        { provide: ApiService, useValue: mockApiService },
        { provide: environment, useValue: { gatewayUrl: baseUrl } },
        { provide: endpoints, useValue: { tickets: { handleTickets: endpoint.handleTickets } } },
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

    it('should handle error scenarios', () => {
      const errorResponse = new Error('Failed to create ticket');
      mockApiService.post.mockReturnValue(throwError(() => errorResponse));

      service.createTicket(mockTicket).subscribe({
        error: (err) => {
          expect(err).toEqual(errorResponse);
        },
      });
    });
  });

  describe('getUserTickets', () => {
    it('should call API get with correct parameters', () => {
      service.getUserTickets().subscribe();

      expect(mockApiService.get).toHaveBeenCalledWith(baseUrl, endpoint.handleTickets);
    });

    it('should return an Observable of SupportTicket array', (done) => {
      service.getUserTickets().subscribe((result) => {
        expect(result).toEqual(mockTicketsList);
        done();
      });
    });

    it('should handle error scenarios', () => {
      const errorResponse = new Error('Failed to fetch tickets');
      mockApiService.get.mockReturnValue(throwError(() => errorResponse));

      service.getUserTickets().subscribe({
        error: (err) => {
          expect(err).toEqual(errorResponse);
        },
      });
    });
  });
});
