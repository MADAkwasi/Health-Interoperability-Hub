import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { SupportPageComponent } from './support.component';
import { TicketService } from '@core/services/ticket/ticket.service';
import { ToastService } from '@core/services/toast/toast.service';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { SupportTicket } from '@shared/models/tickets';
import { toastNotifications } from '@shared/constants/toast';
import { DatePipe } from '@angular/common';
import { ThemedLoaderComponent } from '@shared/components/themed-loader/themed-loader.component';
import { endpoints } from '@shared/constants/endpoints';

describe('SupportPageComponent', () => {
  let component: SupportPageComponent;
  let fixture: ComponentFixture<SupportPageComponent>;
  let mockTicketService: jest.Mocked<Partial<TicketService>>;
  let mockToastService: jest.Mocked<Partial<ToastService>>;
  let mockRouter: jest.Mocked<Partial<Router>>;

  const mockTickets: SupportTicket[] = [
    {
      id: 1,
      ticketNumber: 'TKT-001',
      title: 'Login Issue',
      description: 'Unable to login',
      status: 'OPEN',
      createdAt: '2023-01-01',
      updatedAt: '2023-01-02',
    },
    {
      id: 2,
      ticketNumber: 'TKT-002',
      title: 'Payment Problem',
      description: 'Payment not processing',
      status: 'IN_PROGRESS',
      createdAt: '2023-01-03',
      updatedAt: '2023-01-04',
    },
  ];

  beforeEach(async () => {
    mockTicketService = {
      getAllTickets: jest.fn().mockReturnValue(of(mockTickets).pipe(delay(100))),
    };

    mockToastService = {
      show: jest.fn(),
    };

    mockRouter = {
      navigate: jest.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [DatePipe, ThemedLoaderComponent, SupportPageComponent],
      providers: [
        { provide: TicketService, useValue: mockTicketService },
        { provide: ToastService, useValue: mockToastService },
        { provide: Router, useValue: mockRouter },
        {
          provide: endpoints,
          useValue: { pages: { adminTicketInfo: '/admin/support-n-feedbacks/ticket' } },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SupportPageComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  describe('Initialization', () => {
    it('should initialize with default values', () => {
      expect(component['isFetchingTickets']()).toBe(false);
      expect(component['tickets']()).toEqual([]);
    });

    it('should handle fetch error', fakeAsync(() => {
      mockTicketService.getAllTickets.mockReturnValue(
        throwError(() => new Error('Failed')).pipe(delay(100)),
      );

      component.ngOnInit();
      tick(100);
      fixture.detectChanges();

      expect(component['isFetchingTickets']()).toBe(false);
      expect(mockToastService.show).toHaveBeenCalledWith(
        toastNotifications.operations.fail,
        toastNotifications.status.error,
        toastNotifications.messages.ticketFetchFailure,
      );
    }));
  });

  describe('handleNavigation', () => {
    it('should navigate to ticket details page', () => {
      const ticketNumber = 'TKT-001';
      component['handleNavigation'](ticketNumber);

      expect(mockRouter.navigate).toHaveBeenCalledWith([
        '/admin/support-n-feedbacks/ticket',
        ticketNumber,
      ]);
    });
  });
});
