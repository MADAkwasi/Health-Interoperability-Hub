import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { TicketsPageComponent } from './tickets.component';
import { TicketService } from '@core/services/ticket/ticket.service';
import { ToastService } from '@core/services/toast/toast.service';
import { ThemedLoaderComponent } from '../themed-loader/themed-loader.component';
import { ButtonComponent } from '../button/button.component';
import { FilterInputComponent } from '../filter/filter.component';
import { LucideAngularModule } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { SupportTicket } from '@shared/models/tickets';
import { ticketFilterOptions } from '@shared/constants/filters';

describe('TicketsPageComponent', () => {
  let component: TicketsPageComponent;
  let fixture: ComponentFixture<TicketsPageComponent>;
  let mockTicketService: jest.Mocked<Partial<TicketService>>;
  let mockToastService: jest.Mocked<Partial<ToastService>>;

  const mockTickets: SupportTicket[] = [
    {
      id: 1,
      ticketNumber: 'TK001',
      patientId: '123',
      title: 'Test Ticket 1',
      description: 'Description 1',
      status: 'OPEN',
      updatedAt: '2023-02-02',
      closedAt: '2023-02-02',
      closedByUserId: '54',
      approvedByAdminId: '001',
      createdAt: '2023-01-01',
    },
    {
      id: 2,
      ticketNumber: 'TK002',
      patientId: '456',
      title: 'Test Ticket 2',
      description: 'Description 2',
      status: 'CLOSED',
      updatedAt: '2023-02-02',
      closedAt: '2023-02-02',
      closedByUserId: '54',
      approvedByAdminId: '001',
      createdAt: '2023-01-02',
    },
  ];

  beforeEach(async () => {
    mockTicketService = {
      getUserTickets: jest.fn().mockReturnValue(of(mockTickets).pipe(delay(100))),
    };

    mockToastService = {
      show: jest.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [
        CommonModule,
        LucideAngularModule,
        ThemedLoaderComponent,
        ButtonComponent,
        FilterInputComponent,
        TicketsPageComponent,
      ],
      providers: [
        { provide: TicketService, useValue: mockTicketService },
        { provide: ToastService, useValue: mockToastService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TicketsPageComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(component['isFetchingTickets']()).toBe(false);
    expect(component['tickets']()).toEqual([]);
    expect(component['filters']).toEqual(ticketFilterOptions.slice());
  });

  describe('ngOnInit', () => {
    it('should call fetchTickets on initialization', () => {
      const fetchSpy = jest.spyOn(component, 'fetchTickets');
      component.ngOnInit();
      expect(fetchSpy).toHaveBeenCalled();
    });
  });

  describe('fetchTickets', () => {
    it('should fetch tickets successfully', fakeAsync(() => {
      component['fetchTickets']();
      fixture.detectChanges();
      expect(component['isFetchingTickets']()).toBe(true);
      expect(mockTicketService.getUserTickets).toHaveBeenCalled();

      tick(100);
      fixture.detectChanges();

      expect(component['isFetchingTickets']()).toBe(false);
      expect(component['tickets']()).toEqual(mockTickets);
    }));

    it('should set isFetchingTickets to false even on error', fakeAsync(() => {
      mockTicketService.getUserTickets.mockReturnValue(
        throwError(() => new Error('Failed')).pipe(delay(100)),
      );

      component['fetchTickets']();
      tick(100);

      expect(component['isFetchingTickets']()).toBe(false);
    }));
  });

  describe('Template Integration', () => {
    it('should show loader when fetching tickets', fakeAsync(() => {
      component['fetchTickets']();
      fixture.detectChanges();

      const loader = fixture.nativeElement.querySelector('app-themed-loader');
      expect(loader).toBeTruthy();

      tick(100);
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('app-themed-loader')).toBeNull();
    }));
  });
});
