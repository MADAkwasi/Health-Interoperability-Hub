import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppointmentsPageComponent } from './appointments.component';
import { AppointmentService } from '@core/services/appointment/appointmemnt.service';
import { ToastService } from '@core/services/toast/toast.service';
import { ActivatedRoute, Router, ParamMap } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { BehaviorSubject, of, throwError } from 'rxjs';
import { Appointment } from '@shared/models/appointments';
import { DropdownComponent } from '../../components/dropdown/dropdown.component';
import { PaginationComponent } from '@shared/components/pagination/pagination.component';
import { LoaderComponent } from '@shared/components/loader/loader.component';
import { ButtonComponent } from '@shared/components/button/button.component';

beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    })),
  });
});

describe('AppointmentsPageComponent', () => {
  let component: AppointmentsPageComponent;
  let fixture: ComponentFixture<AppointmentsPageComponent>;
  let appointmentService: jest.Mocked<AppointmentService>;
  let toastService: jest.Mocked<ToastService>;
  let router: jest.Mocked<Router>;
  let activatedRoute: {
    queryParams: BehaviorSubject<Record<string, string>>;
    queryParamMap: BehaviorSubject<ParamMap>;
  };

  const mockAppointments: Appointment[] = [
    { id: '1', status: 'SCHEDULED', visitDate: '2025-07-11', time: '10:00' },
    { id: '2', status: 'IN_PROGRESS', visitDate: '2025-07-12', time: '11:00' },
  ];

  const mockResponse = {
    data: {
      content: mockAppointments,
      pageable: { pageNumber: 0, pageSize: 12 },
      totalElements: 2,
      totalPages: 1,
    },
    message: 'Success',
  };

  beforeEach(async () => {
    const appointmentServiceMock = {
      getAppointments: jest.fn().mockReturnValue(of(mockResponse)),
      deleteAppointment: jest.fn().mockReturnValue(of({})),
      updateAppointment: jest.fn().mockReturnValue(of({})),
    };

    const toastServiceMock = { show: jest.fn() };
    const routerMock = { navigate: jest.fn().mockResolvedValue(true) };
    const queryParamsSubject = new BehaviorSubject<Record<string, string>>({
      page: '1',
      size: '12',
    });
    const queryParamMapSubject = new BehaviorSubject<ParamMap>({
      get: (key: string) => {
        const params = queryParamsSubject.value;
        return params[key] ?? null;
      },
      has: (key: string) => !!queryParamsSubject.value[key],
      keys: Object.keys(queryParamsSubject.value),
    } as ParamMap);
    activatedRoute = {
      queryParams: queryParamsSubject,
      queryParamMap: queryParamMapSubject,
    };

    await TestBed.configureTestingModule({
      imports: [
        CommonModule,
        DropdownComponent,
        PaginationComponent,
        LoaderComponent,
        ButtonComponent,
      ],
      providers: [
        DatePipe,
        { provide: AppointmentService, useValue: appointmentServiceMock },
        { provide: ToastService, useValue: toastServiceMock },
        { provide: Router, useValue: routerMock },
        { provide: ActivatedRoute, useValue: activatedRoute },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AppointmentsPageComponent);
    component = fixture.componentInstance;
    appointmentService = TestBed.inject(AppointmentService) as jest.Mocked<AppointmentService>;
    toastService = TestBed.inject(ToastService) as jest.Mocked<ToastService>;
    router = TestBed.inject(Router) as jest.Mocked<Router>;
    fixture.detectChanges();
  });

  it('should initialize with correct itemsPerPage and fetch appointments', () => {
    jest.spyOn(window, 'matchMedia').mockReturnValue({ matches: false } as MediaQueryList);
    fixture = TestBed.createComponent(AppointmentsPageComponent);
    component = fixture.componentInstance;
    expect(component.itemsPerPage).toBe(12);

    activatedRoute.queryParams.next({ page: '2', size: '6' });
    expect(component.currentPage()).toBe(1);
    expect(appointmentService.getAppointments).toHaveBeenCalledWith({ pageNumber: 1, pageSize: 6 });
    expect(component.appointments()).toEqual(mockAppointments);
    expect(component.totalRecords()).toBe(2);
    expect(component.numOfPages()).toBe(1);
  });

  it('should handle invalid query params', () => {
    activatedRoute.queryParams.next({ page: 'invalid', size: 'invalid' });
    expect(component.currentPage()).toBe(0);
    expect(component.itemsPerPage).toBe(12);
    expect(appointmentService.getAppointments).toHaveBeenCalledWith({
      pageNumber: 0,
      pageSize: 12,
    });
  });

  it('should filter appointments and reset page', () => {
    component.onFilterSelected('CANCELLED');
    expect(component.currentPage()).toBe(0);
    expect(component.selectedState).toBe('CANCELLED');
    expect(router.navigate).toHaveBeenCalledWith([], {
      relativeTo: activatedRoute,
      queryParams: { page: 1 },
      queryParamsHandling: 'merge',
    });
    expect(appointmentService.getAppointments).toHaveBeenCalledWith({
      pageNumber: 0,
      pageSize: 12,
      status: 'CANCELLED',
    });
  });

  it('should toggle appointment modal', () => {
    const event = new Event('click');
    jest.spyOn(event, 'stopPropagation');
    component.toggleAppointmentModal('1', event);
    expect(component.openModalAppointmentId).toBe('1');
    expect(event.stopPropagation).toHaveBeenCalled();

    component.toggleAppointmentModal('1', event);
    expect(component.openModalAppointmentId).toBeNull();
  });

  it('should handle document click to close modal', () => {
    component.openModalAppointmentId = '1';
    component.onDocumentClick();
    expect(component.openModalAppointmentId).toBeNull();
  });

  it('should determine last or second-to-last appointments', () => {
    component.appointments.set([
      ...mockAppointments,
      { id: '3', status: 'COMPLETED' },
      { id: '4', status: 'CANCELLED' },
    ]);
    expect(component.isLastOrSecondToLast(0)).toBe(false);
    expect(component.isLastOrSecondToLast(2)).toBe(true);
    expect(component.isLastOrSecondToLast(3)).toBe(true);
    component.appointments.set([]);
  });

  it('should handle getAppointments with errors', () => {
    appointmentService.getAppointments.mockReturnValueOnce(throwError(() => ({ status: 404 })));
    component.getAppointments();
    expect(toastService.show).toHaveBeenCalledWith(expect.any(String), 'error', expect.any(String));
    expect(component.loading()).toBe(false);

    appointmentService.getAppointments.mockReturnValueOnce(
      throwError(() => new Error('Server error')),
    );
    component.getAppointments();
    expect(toastService.show).toHaveBeenCalledWith(expect.any(String), 'error', expect.any(String));
  });

  it('should handle appointment action errors', () => {
    appointmentService.deleteAppointment.mockReturnValueOnce(
      throwError(() => new Error('Delete failed')),
    );
    component.deleteAppointment('1', '1:DELETE');
    expect(toastService.show).toHaveBeenCalledWith(expect.any(String), 'error', expect.any(String));
    expect(component.actionLoading['1:DELETE']).toBe(false);

    appointmentService.updateAppointment.mockReturnValueOnce(
      throwError(() => new Error('Update failed')),
    );
    component.updateAppointment({ id: '1', status: 'CANCELLED' }, '1:CANCELLED');
    expect(toastService.show).toHaveBeenCalledWith(expect.any(String), 'error', expect.any(String));
    expect(component.actionLoading['1:CANCELLED']).toBe(false);
  });

  it('should navigate to previous page when current page is empty after deletion', () => {
    component.appointments.set([mockAppointments[0]]);
    component.totalRecords.set(1);
    component.currentPage.set(1);
    component.deleteAppointment('1', '1:DELETE');
    expect(component.currentPage()).toBe(0);
    expect(appointmentService.getAppointments).toHaveBeenCalled();
  });

  it('should navigate to chat', () => {
    component.messageDoctor('1');
    expect(router.navigate).toHaveBeenCalledWith(['/chat/1']);
    expect(component.openModalAppointmentId).toBeNull();
  });

  it('should return correct appointment actions', () => {
    expect(component.getAppointmentActions('SCHEDULED')).toEqual([
      { label: 'Cancel Appointment', status: 'CANCELLED', color: 'text-red-600' },
      { label: 'In Progress', status: 'IN_PROGRESS', color: 'text-amber-600' },
      { label: 'Completed', status: 'COMPLETED', color: 'text-green-600' },
    ]);
    expect(component.getAppointmentActions('IN_PROGRESS')).toEqual([
      { label: 'Completed', status: 'COMPLETED', color: 'text-green-600' },
    ]);
    expect(component.getAppointmentActions('COMPLETED')).toEqual([
      { label: 'Delete Appointment', status: 'DELETE', color: 'text-red-600' },
    ]);
    expect(component.getAppointmentActions('CANCELLED')).toEqual([
      { label: 'Delete Appointment', status: 'DELETE', color: 'text-red-600' },
    ]);
    expect(component.getAppointmentActions('ALL')).toEqual([]);
  });

  it('should check action loading state', () => {
    component.actionLoading['1:DELETE'] = true;
    expect(component.isActionLoading('1', 'DELETE')).toBe(true);
    expect(component.isActionLoading('1', 'CANCELLED')).toBe(false);
  });
});
