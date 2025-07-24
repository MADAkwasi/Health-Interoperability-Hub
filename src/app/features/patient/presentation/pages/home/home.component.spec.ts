import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HomePageComponent } from './home.component';
import { provideMockStore } from '@ngrx/store/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { PatientService } from '@core/services/patient/patient.service';
import { MedicationsService } from '@core/services/medications/medications.service';
import { TabsService } from '@core/services/tab/tab.service';
import { ToastService } from '@core/services/toast/toast.service';
import { of, throwError } from 'rxjs';
import { PatientVisit, RecentActivities } from '@shared/models';
import { MedicationsData } from '@shared/models/medications';
import { selectUserProfile } from '@core/store';
import { ThemedLoaderComponent } from '@shared/components/themed-loader/themed-loader.component';
import { ListContainerComponent } from '@shared/components';
import { toastNotifications } from '@shared/constants/toast';
import { endpoints } from '@shared/constants/endpoints';

describe('HomePageComponent', () => {
  let component: HomePageComponent;
  let fixture: ComponentFixture<HomePageComponent>;
  let store: Store;
  let patientService: jest.Mocked<PatientService>;
  let medicationService: jest.Mocked<MedicationsService>;
  let tabsService: jest.Mocked<TabsService>;
  let toastService: jest.Mocked<ToastService>;
  let router: Router;

  const mockUser = { userId: '123' };
  const mockAppointments: PatientVisit[] = [{ id: '1', date: '2023-01-01' }];
  const mockMedications: MedicationsData[] = [{ id: '1', name: 'Medication' }];
  const mockActivities: RecentActivities[] = [
    {
      id: 'activity-1',
      type: 'NOTE_ADDED',
      description: 'Test activity',
      timestamp: '2023-01-01',
    },
  ];

  beforeEach(async () => {
    patientService = {
      getUpcomingPatientVisits: jest.fn(),
      getRecentActivities: jest.fn(),
    } as unknown as jest.Mocked<PatientService>;

    medicationService = {
      getMedications: jest.fn(),
    } as unknown as jest.Mocked<MedicationsService>;

    tabsService = {
      setActiveTab: jest.fn(),
    } as unknown as jest.Mocked<TabsService>;

    toastService = {
      show: jest.fn(),
    } as unknown as jest.Mocked<ToastService>;

    await TestBed.configureTestingModule({
      imports: [HomePageComponent, ThemedLoaderComponent, ListContainerComponent],
      providers: [
        provideMockStore({
          initialState: {
            user: {
              data: mockUser,
              loading: false,
              error: null,
            },
          },
          selectors: [{ selector: selectUserProfile, value: mockUser }],
        }),
        { provide: ActivatedRoute, useValue: {} },
        { provide: PatientService, useValue: patientService },
        { provide: MedicationsService, useValue: medicationService },
        { provide: TabsService, useValue: tabsService },
        { provide: ToastService, useValue: toastService },
      ],
    }).compileComponents();

    store = TestBed.inject(Store);
    router = TestBed.inject(Router);
  });

  beforeEach(() => {
    jest.clearAllMocks();
    patientService.getUpcomingPatientVisits.mockReturnValue(of({ data: [] }));
    medicationService.getMedications.mockReturnValue(of({ data: [] }));
    patientService.getRecentActivities.mockReturnValue(of([]));
  });

  it('should create', () => {
    fixture = TestBed.createComponent(HomePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  describe('effect', () => {
    it('should fetch appointments, medications and activities when user is present', fakeAsync(() => {
      patientService.getUpcomingPatientVisits.mockReturnValue(of({ data: mockAppointments }));
      medicationService.getMedications.mockReturnValue(of({ data: mockMedications }));
      patientService.getRecentActivities.mockReturnValue(of(mockActivities));

      fixture = TestBed.createComponent(HomePageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
      tick();

      expect(patientService.getUpcomingPatientVisits).toHaveBeenCalled();
      expect(medicationService.getMedications).toHaveBeenCalledWith('123');
      expect(patientService.getRecentActivities).toHaveBeenCalled();
      expect(component['appointments']()).toEqual(mockAppointments);
      expect(component['medications']()).toEqual(mockMedications);
      expect(component['activities']()).toEqual(mockActivities);
      expect(component['isFetchingAppointments']()).toBe(false);
      expect(component['isFetchingMedications']()).toBe(false);
      expect(component['isFetchingActivities']()).toBe(false);
    }));

    it('should not fetch data when user is null', fakeAsync(() => {
      jest.spyOn(store, 'selectSignal').mockReturnValue(() => null);
      fixture = TestBed.createComponent(HomePageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
      tick();

      expect(patientService.getUpcomingPatientVisits).not.toHaveBeenCalled();
      expect(medicationService.getMedications).not.toHaveBeenCalled();
      expect(patientService.getRecentActivities).not.toHaveBeenCalled();
      expect(component['appointments']()).toEqual([]);
      expect(component['medications']()).toEqual([]);
      expect(component['activities']()).toEqual([]);
      expect(component['isFetchingAppointments']()).toBe(true);
      expect(component['isFetchingMedications']()).toBe(true);
      expect(component['isFetchingActivities']()).toBe(true);
    }));
  });

  describe('fetchUpcomingAppointments', () => {
    it('should fetch appointments successfully', fakeAsync(() => {
      fixture = TestBed.createComponent(HomePageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();

      patientService.getUpcomingPatientVisits.mockReturnValue(of({ data: mockAppointments }));

      component['fetchUpcomingAppointments']();
      tick();
      fixture.detectChanges();

      expect(patientService.getUpcomingPatientVisits).toHaveBeenCalled();
      expect(component['appointments']()).toEqual(mockAppointments);
      expect(component['isFetchingAppointments']()).toBe(false);
      expect(toastService.show).not.toHaveBeenCalled();
    }));

    it('should handle appointment fetch error', fakeAsync(() => {
      fixture = TestBed.createComponent(HomePageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();

      patientService.getUpcomingPatientVisits.mockReturnValue(throwError(() => new Error('Error')));
      const { faildOperations, status, messages } = toastNotifications;

      component['fetchUpcomingAppointments']();
      tick();
      fixture.detectChanges();

      expect(patientService.getUpcomingPatientVisits).toHaveBeenCalled();
      expect(component['appointments']()).toEqual([]);
      expect(component['isFetchingAppointments']()).toBe(false);
      expect(toastService.show).toHaveBeenCalledWith(
        faildOperations.fetch,
        status.error,
        messages.visitFetchFailure,
      );
    }));
  });

  describe('fetchMedications', () => {
    it('should fetch medications successfully', fakeAsync(() => {
      fixture = TestBed.createComponent(HomePageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
      medicationService.getMedications.mockReturnValue(of({ data: mockMedications }));

      component['fetchMedications']('123');
      tick();
      fixture.detectChanges();

      expect(medicationService.getMedications).toHaveBeenCalledWith('123');
      expect(component['medications']()).toEqual(mockMedications);
      expect(component['isFetchingMedications']()).toBe(false);
      expect(toastService.show).not.toHaveBeenCalled();
    }));

    it('should handle medication fetch error', fakeAsync(() => {
      fixture = TestBed.createComponent(HomePageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();

      medicationService.getMedications.mockReturnValue(throwError(() => new Error('Error')));
      const { faildOperations, status, messages } = toastNotifications;

      component['fetchMedications']('123');
      tick();
      fixture.detectChanges();

      expect(medicationService.getMedications).toHaveBeenCalledWith('123');
      expect(component['medications']()).toEqual([]);
      expect(component['isFetchingMedications']()).toBe(false);
      expect(toastService.show).toHaveBeenCalledWith(
        faildOperations.fetch,
        status.error,
        messages.medicationsFetchFailure,
      );
    }));
  });

  describe('fetchActivities', () => {
    it('should fetch activities successfully', fakeAsync(() => {
      fixture = TestBed.createComponent(HomePageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
      patientService.getRecentActivities.mockReturnValue(of(mockActivities));

      component['fetchActivities']();
      tick();
      fixture.detectChanges();

      expect(patientService.getRecentActivities).toHaveBeenCalled();
      expect(component['activities']()).toEqual(mockActivities);
      expect(component['isFetchingActivities']()).toBe(false);
      expect(toastService.show).not.toHaveBeenCalled();
    }));

    it('should handle activities fetch error', fakeAsync(() => {
      fixture = TestBed.createComponent(HomePageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();

      patientService.getRecentActivities.mockReturnValue(throwError(() => new Error('Error')));
      const { faildOperations, status, messages } = toastNotifications;

      component['fetchActivities']();
      tick();
      fixture.detectChanges();

      expect(patientService.getRecentActivities).toHaveBeenCalled();
      expect(component['activities']()).toEqual([]);
      expect(component['isFetchingActivities']()).toBe(false);
      expect(toastService.show).toHaveBeenCalledWith(
        faildOperations.fetch,
        status.error,
        messages.activitiesFetchFailure,
      );
    }));
  });

  describe('Navigation', () => {
    it('should navigate to appointments using endpoints', () => {
      fixture = TestBed.createComponent(HomePageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();

      const navigateSpy = jest.spyOn(router, 'navigate');
      component['handleAppointmentNavigate']();
      expect(navigateSpy).toHaveBeenCalledWith([endpoints.pages.patientAppointments]);
    });

    it('should navigate to medications tab using endpoints', () => {
      fixture = TestBed.createComponent(HomePageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();

      const navigateSpy = jest.spyOn(router, 'navigate');
      component['handleMedicationsNavigate']();
      expect(tabsService.setActiveTab).toHaveBeenCalledWith(1);
      expect(navigateSpy).toHaveBeenCalledWith([endpoints.pages.patientRecords]);
    });
  });

  describe('Computed properties', () => {
    beforeEach(() => {
      jest.clearAllMocks();
      patientService.getUpcomingPatientVisits.mockReturnValue(of({ data: [] }));
      medicationService.getMedications.mockReturnValue(of({ data: [] }));
      patientService.getRecentActivities.mockReturnValue(of([]));
    });

    it('should return loading state when any fetching signal is true', fakeAsync(() => {
      fixture = TestBed.createComponent(HomePageComponent);
      component = fixture.componentInstance;
      jest.spyOn(component, 'user').mockReturnValue(() => null);
      fixture.detectChanges();

      component['isFetchingAppointments'].set(true);
      component['isFetchingMedications'].set(false);
      component['isFetchingActivities'].set(false);
      fixture.detectChanges();
      tick();
      expect(component['isLoading']()).toBe(true);

      component['isFetchingAppointments'].set(false);
      component['isFetchingMedications'].set(true);
      component['isFetchingActivities'].set(false);
      fixture.detectChanges();
      tick();
      expect(component['isLoading']()).toBe(true);

      component['isFetchingAppointments'].set(false);
      component['isFetchingMedications'].set(false);
      component['isFetchingActivities'].set(true);
      fixture.detectChanges();
      tick();
      expect(component['isLoading']()).toBe(false);
    }));
  });

  describe('Signal properties', () => {
    beforeEach(() => {
      jest.clearAllMocks();
      patientService.getUpcomingPatientVisits.mockReturnValue(of({ data: [] }));
      medicationService.getMedications.mockReturnValue(of({ data: [] }));
      patientService.getRecentActivities.mockReturnValue(of([]));
    });

    it('should initialize activities as empty array', () => {
      fixture = TestBed.createComponent(HomePageComponent);
      component = fixture.componentInstance;
      expect(component['activities']()).toEqual([]);
    });

    it('should initialize isFetchingActivities as false', () => {
      fixture = TestBed.createComponent(HomePageComponent);
      component = fixture.componentInstance;
      expect(component['isFetchingActivities']()).toBe(false);
    });
  });
});
