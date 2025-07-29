/* eslint-disable @typescript-eslint/no-explicit-any */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { TicketPageComponent } from './ticket.component';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { TicketService } from '@core/services/ticket/ticket.service';
import { ToastService } from '@core/services/toast/toast.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonComponent, InputComponent } from '@shared/components';
import { of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { SupportTicket } from '@shared/models/tickets';
import { toastNotifications } from '@shared/constants/toast';
import { LucideAngularModule } from 'lucide-angular';
import { checkFieldErrors } from '@shared/utils/helpers/errorHandlers';

describe('TicketPageComponent', () => {
  let component: TicketPageComponent;
  let fixture: ComponentFixture<TicketPageComponent>;
  let mockTicketService: jest.Mocked<Partial<TicketService>>;
  let mockToastService: jest.Mocked<Partial<ToastService>>;
  let mockActivatedRoute: any;

  const mockTicket: SupportTicket = {
    id: 123,
    ticketNumber: 'TKT-2023-123',
    title: 'Test Ticket',
    description: 'Test Description',
    status: 'OPEN',
    createdAt: '2023-01-01',
    updatedAt: '2023-01-02',
  };

  beforeEach(async () => {
    mockTicketService = {
      getTicket: jest.fn().mockReturnValue(of(mockTicket).pipe(delay(100))),
      updateTicketStatus: jest.fn().mockReturnValue(of({}).pipe(delay(100))),
    };

    mockToastService = {
      show: jest.fn(),
    };

    mockActivatedRoute = {
      params: of({ ticketId: 'TKT-2023-123' }),
    };

    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        ButtonComponent,
        InputComponent,
        LucideAngularModule,
        RouterLink,
        TicketPageComponent,
      ],
      providers: [
        FormBuilder,
        { provide: TicketService, useValue: mockTicketService },
        { provide: ToastService, useValue: mockToastService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TicketPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  describe('Initialization', () => {
    it('should fetch ticket on init', fakeAsync(() => {
      component.ngOnInit();
      expect(component['isFetchingTicket']()).toBe(true);
      expect(mockTicketService.getTicket).toHaveBeenCalledWith('TKT-2023-123');

      tick(100);
      fixture.detectChanges();

      expect(component['isFetchingTicket']()).toBe(false);
      expect(component['ticket']()).toEqual(mockTicket);
      expect(component['ticketForm'].value).toEqual({
        title: mockTicket.title,
        description: mockTicket.description,
      });
    }));
  });

  describe('fetchTicket', () => {
    it('should handle successful ticket fetch', fakeAsync(() => {
      component['fetchTicket']('TKT-2023-123');
      expect(component['isFetchingTicket']()).toBe(true);

      tick(100);
      fixture.detectChanges();

      expect(component['isFetchingTicket']()).toBe(false);
      expect(component['ticket']()).toEqual(mockTicket);
    }));

    it('should handle ticket fetch error', fakeAsync(() => {
      mockTicketService.getTicket.mockReturnValue(
        throwError(() => new Error('Failed')).pipe(delay(100)),
      );

      component['fetchTicket']('TKT-2023-123');
      tick(100);
      fixture.detectChanges();

      expect(component['isFetchingTicket']()).toBe(false);
      expect(mockToastService.show).toHaveBeenCalledWith(
        toastNotifications.operations.fail,
        toastNotifications.status.error,
        toastNotifications.messages.ticketFetchFailure,
      );
    }));
  });

  describe('onSubmit', () => {
    beforeEach(fakeAsync(() => {
      component.ngOnInit();
      tick(100);
      fixture.detectChanges();
    }));

    it('should toggle ticket status from OPEN to CLOSED', fakeAsync(() => {
      component['onSubmit']();
      expect(component['isSubmitting']()).toBe(true);
      expect(mockTicketService.updateTicketStatus).toHaveBeenCalledWith(123, 'CLOSED');

      tick(100);
      fixture.detectChanges();

      expect(component['isSubmitting']()).toBe(false);
    }));

    it('should toggle ticket status from CLOSED to OPEN', fakeAsync(() => {
      component['ticket'].set({ ...mockTicket, status: 'CLOSED' });

      component['onSubmit']();
      expect(mockTicketService.updateTicketStatus).toHaveBeenCalledWith(123, 'OPEN');

      tick(100);
      fixture.detectChanges();
    }));

    it('should handle update error', fakeAsync(() => {
      mockTicketService.updateTicketStatus.mockReturnValue(
        throwError(() => new Error('Failed')).pipe(delay(100)),
      );

      component['onSubmit']();
      tick(100);
      fixture.detectChanges();

      expect(component['isSubmitting']()).toBe(false);
      expect(mockToastService.show).toHaveBeenCalledWith(
        toastNotifications.operations.fail,
        toastNotifications.status.error,
        toastNotifications.messages.ticketUpdateFailure,
      );
    }));

    it('should do nothing if no ticket is loaded', () => {
      component['ticket'].set(null);
      component['onSubmit']();
      expect(mockTicketService.updateTicketStatus).not.toHaveBeenCalled();
    });
  });

  describe('Form State', () => {
    it('should have disabled form controls', () => {
      expect(component['ticketForm'].get('title')?.disabled).toBe(true);
      expect(component['ticketForm'].get('description')?.disabled).toBe(true);
    });

    it('should patch form values when ticket is loaded', fakeAsync(() => {
      component.ngOnInit();
      tick(100);
      fixture.detectChanges();

      expect(component['ticketForm'].value).toEqual({
        title: mockTicket.title,
        description: mockTicket.description,
      });
    }));
  });

  describe('checkFieldErrors', () => {
    it('should use the imported checkFieldErrors function', () => {
      expect(component['checkFieldErrors']).toBe(checkFieldErrors);
    });
  });
});
