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
import { AuthService } from '@core/services/auth/auth.service';
import { UserRole } from '@shared/models/userRoles';
import { SeoService } from '@core/services/seo/seo.service';

describe('TicketsPageComponent', () => {
  let component: TicketsPageComponent;
  let fixture: ComponentFixture<TicketsPageComponent>;
  let mockTicketService: jest.Mocked<Partial<TicketService>>;
  let mockAuthService: jest.Mocked<Partial<AuthService>>;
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

    mockAuthService = {
      getUserRole: jest.fn().mockReturnValue(UserRole.Patient),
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
        { provide: AuthService, useValue: mockAuthService },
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

  describe('Metadata Selection', () => {
    const mockSeoMetadata = [
      { title: 'My Tickets - Patient Portal' },
      { title: 'Support Tickets - Provider Portal' },
    ];

    beforeEach(() => {
      jest.mock('@shared/constants/seo', () => ({
        PAGES_SEO_METADATA: mockSeoMetadata,
      }));
    });

    it('should select patient metadata for patient role', () => {
      mockAuthService.getUserRole.mockReturnValue(UserRole.Patient);
      fixture = TestBed.createComponent(TicketsPageComponent);
      component = fixture.componentInstance;

      expect(component['metadata']?.title).toBe('My Tickets - Patient Portal');
    });

    it('should select provider metadata for provider role', () => {
      mockAuthService.getUserRole.mockReturnValue(UserRole.Provider);
      fixture = TestBed.createComponent(TicketsPageComponent);
      component = fixture.componentInstance;

      expect(component['metadata']?.title).toBe('Support Tickets - Provider Portal');
    });

    it('should not select metadata for other roles', () => {
      mockAuthService.getUserRole.mockReturnValue(UserRole.Admin);
      fixture = TestBed.createComponent(TicketsPageComponent);
      component = fixture.componentInstance;

      expect(component['metadata']).toBeUndefined();
    });
  });

  describe('SEO Initialization', () => {
    let mockSeoService: jest.Mocked<SeoService>;

    beforeEach(() => {
      mockSeoService = {
        updateMetaData: jest.fn(),
      } as unknown as jest.Mocked<SeoService>;

      TestBed.overrideProvider(SeoService, { useValue: mockSeoService });
      fixture = TestBed.createComponent(TicketsPageComponent);
      component = fixture.componentInstance;
    });

    it('should call updateMetaData on init', () => {
      component.ngOnInit();
      expect(mockSeoService.updateMetaData).toHaveBeenCalled();
    });
  });
});
