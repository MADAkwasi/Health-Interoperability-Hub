import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ManageConsentComponent } from './manage-consent.component';
import { ConsentService } from '@core/services/consent/consent.service';
import { ToastService } from '@core/services/toast/toast.service';
import { ActivatedRoute } from '@angular/router';
import { of, throwError } from 'rxjs';
import {
  ConsentBase,
  PageableData,
  PageableSort,
  SharingResponse,
  SharingResponseData,
} from '@shared/models/consent';
import { toastNotifications } from '@shared/constants/toast';
import { SharingTableComponent } from '../sharing-table/sharing-table.component';
import { ReactiveFormsModule, FormControl } from '@angular/forms';

jest.mock('@core/services/consent/consent.service');
jest.mock('@core/services/toast/toast.service');

describe('ManageConsentComponent', () => {
  let component: ManageConsentComponent;
  let fixture: ComponentFixture<ManageConsentComponent>;
  let consentService: jest.Mocked<ConsentService>;
  let toastService: jest.Mocked<ToastService>;
  let activatedRoute: Partial<ActivatedRoute>;

  const mockConsent: ConsentBase = {
    id: 1,
    providerName: 'Dr. Smith',
    providerPhoneNumber: '123-456-7890',
    providerDepartment: 'Cardiology',
    consentedOn: '2025-07-01T00:00:00Z',
    providerId: 'provider1',
  };

  const SharingResponse: SharingResponse = {
    content: [mockConsent],
    totalElements: 1,
    totalPages: 1,
    size: 6,
    numberOfElements: 1,
    pageable: {
      pageNumber: 0,
      pageSize: 6,
      providerName: undefined,
    } as PageableData,
    sort: {
      sorted: true,
      empty: false,
      unsorted: false,
    } as PageableSort,
  };

  const mockPageableResponse: SharingResponseData = {
    message: 'Fetched successfully',
    data: SharingResponse,
  };

  beforeEach(async () => {
    activatedRoute = {
      queryParams: of({ page: '0', size: '6' }),
      queryParamMap: of({
        get: (key: string) => {
          let value;
          if (key === 'page') {
            value = '1';
          } else if (key === 'size') {
            value = '6';
          } else {
            value = null;
          }
          return value;
        },
        has: (key: string) => key === 'page' || key === 'size',
        getAll: (key: string) => {
          let value;
          if (key === 'page') {
            value = '1';
          } else if (key === 'size') {
            value = '6';
          } else {
            value = null;
          }
          return value ? [value] : [];
        },
        keys: ['page', 'size'],
      }),
    };

    consentService = {
      getActiveSharing: jest.fn().mockReturnValue(
        of({
          success: true,
          message: 'Fetched successfully',
          data: {
            content: [],
            totalElements: 0,
            totalPages: 1,
            number: 0,
            pageable: {},
            size: 6,
            sort: {},
            numberOfElements: 0,
          },
          timestamp: new Date().toISOString(),
        }),
      ),
      getPendingSharing: jest.fn().mockReturnValue(of(mockPageableResponse)),
      clearCache: jest.fn().mockReturnValue(of(void 0)),
      updateSharingStatus: jest.fn().mockReturnValue(
        of({
          success: true,
          message: 'Updated successfully',
          data: null,
          timestamp: new Date().toISOString(),
        }),
      ),
    } as unknown as jest.Mocked<ConsentService>;

    toastService = {
      show: jest.fn(),
    } as unknown as jest.Mocked<ToastService>;

    await TestBed.configureTestingModule({
      imports: [ManageConsentComponent, SharingTableComponent, ReactiveFormsModule],
      providers: [
        { provide: ConsentService, useValue: consentService },
        { provide: ToastService, useValue: toastService },
        { provide: ActivatedRoute, useValue: activatedRoute },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageConsentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
    expect(component['searchControl']()).toBeInstanceOf(FormControl);
    expect(component['pendingConsents']()).toEqual([mockConsent]);
    expect(component['ActiveConsents']()).toEqual([]);
    expect(component['currentPage']()).toBe(0);
    expect(component['totalRecords']()).toBe(1);
    expect(component['numOfPages']()).toBe(1);
  });

  it('should initialize with query params and fetch data', fakeAsync(() => {
    activatedRoute.queryParams = of({ page: '2', size: '12' });
    fixture = TestBed.createComponent(ManageConsentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    tick();

    expect(component['currentPage']()).toBe(1);
    expect(consentService.getPendingSharing).toHaveBeenCalledWith({
      pageNumber: 1,
      pageSize: 12,
      providerName: '',
    });
    expect(consentService.getActiveSharing).toHaveBeenCalled();
  }));

  it('should fetch active consents on initialization', fakeAsync(() => {
    consentService.getActiveSharing.mockReturnValue(of(mockPageableResponse));
    fixture = TestBed.createComponent(ManageConsentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    tick();

    expect(component['ActiveConsents']()).toEqual([mockConsent]);
    expect(component['loadingActiveSharing']()).toBe(false);
    expect(toastService.show).not.toHaveBeenCalled();
  }));

  it('should handle 404 error when fetching active consents', fakeAsync(() => {
    consentService.getActiveSharing.mockReturnValue(throwError(() => ({ status: 404 })));
    fixture = TestBed.createComponent(ManageConsentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    tick();

    expect(component['ActiveConsents']()).toEqual([]);
    expect(component['loadingActiveSharing']()).toBe(false);
    expect(toastService.show).toHaveBeenCalledWith(
      toastNotifications.faildOperations.fetch,
      toastNotifications.status.error,
      toastNotifications.messages.use404,
    );
  }));

  it('should handle general error when fetching active consents', fakeAsync(() => {
    consentService.getActiveSharing.mockReturnValue(throwError(() => new Error('Fetch error')));
    fixture = TestBed.createComponent(ManageConsentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    tick();

    expect(component['ActiveConsents']()).toEqual([]);
    expect(component['loadingActiveSharing']()).toBe(false);
    expect(toastService.show).toHaveBeenCalledWith(
      toastNotifications.faildOperations.fetch,
      toastNotifications.status.error,
      toastNotifications.messages.fetchFailed,
    );
  }));

  it('should fetch pending consents with pagination', fakeAsync(() => {
    fixture.detectChanges();
    tick();

    expect(component['pendingConsents']()).toEqual([mockConsent]);
    expect(component['totalRecords']()).toBe(1);
    expect(component['numOfPages']()).toBe(1);
    expect(component['loadingPendingSharing']()).toBe(false);
    expect(consentService.getPendingSharing).toHaveBeenCalledWith({
      pageNumber: 0,
      pageSize: 6,
      providerName: '',
    });
  }));

  it('should update pending consents on search change', fakeAsync(() => {
    component['searchControl']().setValue('Dr. Smith');
    tick();

    expect(consentService.getPendingSharing).toHaveBeenCalledWith({
      pageNumber: 0,
      pageSize: 6,
      providerName: 'Dr. Smith',
    });
    expect(component['loadingPendingSharing']()).toBe(false);
  }));

  it('should handle action click for approving pending consent', fakeAsync(() => {
    component['pendingConsents'].set([mockConsent]);
    const event = { action: 'APPROVE', row: { id: 1, providerId: 'provider1' }, index: 0 };
    consentService.updateSharingStatus.mockReturnValue(of(mockPageableResponse));

    component['onActionClick'](event);
    tick();

    expect(consentService.updateSharingStatus).toHaveBeenCalledWith(1, 'provider1', 'APPROVE');
    expect(component['pendingConsents']()).toEqual([]);
    expect(component['updatingIds']()).toEqual([]);
    expect(toastService.show).toHaveBeenCalledWith(
      toastNotifications.operations.update,
      toastNotifications.status.success,
      toastNotifications.messages.recordUpdated,
    );
    expect(consentService.getActiveSharing).toHaveBeenCalled();
  }));

  it('should handle action click for revoking active consent', fakeAsync(() => {
    component['ActiveConsents'].set([mockConsent]);
    const event = { action: 'REVOKE', row: { id: 1, providerId: 'provider1' }, index: 0 };
    consentService.updateSharingStatus.mockReturnValue(of(mockPageableResponse));

    component['onActionClick'](event);
    tick();

    expect(consentService.updateSharingStatus).toHaveBeenCalledWith(1, 'provider1', 'REVOKE');
    expect(component['ActiveConsents']()).toEqual([]);
    expect(component['updatingIds']()).toEqual([]);
    expect(toastService.show).toHaveBeenCalledWith(
      toastNotifications.operations.update,
      toastNotifications.status.success,
      toastNotifications.messages.recordUpdated,
    );
    expect(consentService.getPendingSharing).toHaveBeenCalled();
  }));

  it('should handle error when updating consent status', fakeAsync(() => {
    component['pendingConsents'].set([mockConsent]);
    const event = { action: 'APPROVE', row: { id: 1, providerId: 'provider1' }, index: 0 };
    consentService.updateSharingStatus.mockReturnValue(
      throwError(() => ({ status: 404, message: 'Not found' })),
    );

    component['onActionClick'](event);
    tick();

    expect(consentService.updateSharingStatus).toHaveBeenCalledWith(1, 'provider1', 'APPROVE');
    expect(component['pendingConsents']()).toEqual([mockConsent]);
    expect(component['updatingIds']()).toEqual([]);
    expect(toastService.show).toHaveBeenCalledWith(
      toastNotifications.faildOperations.update,
      toastNotifications.status.error,
      'Not found',
    );
  }));

  it('should compute active sharing data correctly', () => {
    component['ActiveConsents'].set([mockConsent]);
    const activeSharingData = component['activeSharingData']();

    expect(activeSharingData).toEqual([
      {
        providerName: 'Dr. Smith',
        providerPhoneNumber: '123-456-7890',
        consentedOn: new Date('2025-07-01T00:00:00Z').toLocaleDateString(),
        nameRole: 'Cardiology',
        id: 1,
        providerId: 'provider1',
      },
    ]);
  });

  it('should compute pending sharing data correctly', () => {
    component['pendingConsents'].set([mockConsent]);
    const pendingSharingData = component['pendingSharingData']();

    expect(pendingSharingData).toEqual([
      {
        providerName: 'Dr. Smith',
        department: 'Cardiology',
        phone: '123-456-7890',
        id: 1,
        providerId: 'provider1',
      },
    ]);
  });
});
