import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { RecordsPageComponent } from './records.component';
import { LabResultsService } from '@core/services/lab-results/lab-results.service';
import { PatientService } from '@core/services/patient/patient.service';
import { Store } from '@ngrx/store';
import { ToastService } from '@core/services/toast/toast.service';
import { MedicationsService } from '@core/services/medications/medications.service';
import { of, throwError } from 'rxjs';
import { PatientVisit } from '@shared/models';
import { MedicationsData } from '@shared/models/medications';
import { LabResultsData } from '@shared/models/labResults';
import { toastNotifications } from '@shared/constants/toast';

describe('RecordsPageComponent', () => {
  let component: RecordsPageComponent;
  let fixture: import('@angular/core/testing').ComponentFixture<RecordsPageComponent>;
  let mockLabResultsService: jest.Mocked<LabResultsService>;
  let mockMedicationsService: jest.Mocked<MedicationsService>;
  let mockPatientService: jest.Mocked<PatientService>;
  let mockStore: jest.Mocked<Store>;
  let mockToastService: jest.Mocked<ToastService>;

  const mockLabResults: LabResultsData[] = [
    { id: 1, labTest: 'Blood Test', resultDate: '2023-01-01', value: '' },
    { id: 2, labTest: 'Urine Test', resultDate: '2023-02-01', value: '' },
  ];

  const mockMedications: MedicationsData[] = [
    { id: 1, name: 'Medication A', dosage: '10mg' },
    { id: 2, name: 'Medication B', dosage: '20mg' },
  ];

  const mockVisits: PatientVisit[] = [
    { id: 'visit-1', title: 'Checkup', visitDate: '2023-01-01', status: 'COMPLETED' },
  ];

  const mockPaginatedVisits = {
    data: {
      content: mockVisits,
      totalElements: 1,
      page: 0,
      size: 10,
      totalPages: 1,
    },
  };

  beforeEach(async () => {
    mockLabResultsService = {
      getPatientLabResults: jest.fn().mockReturnValue(of({ data: [] })),
    } as unknown as jest.Mocked<LabResultsService>;

    mockMedicationsService = {
      getMedications: jest.fn().mockReturnValue(of({ data: [] })),
    } as unknown as jest.Mocked<MedicationsService>;

    mockPatientService = {
      getPatientVisits: jest.fn().mockReturnValue(of(mockPaginatedVisits)),
    } as unknown as jest.Mocked<PatientService>;

    mockStore = {
      selectSignal: jest.fn(),
    } as unknown as jest.Mocked<Store>;

    mockToastService = {
      show: jest.fn(),
    } as unknown as jest.Mocked<ToastService>;

    await TestBed.configureTestingModule({
      imports: [RecordsPageComponent],
      providers: [
        { provide: LabResultsService, useValue: mockLabResultsService },
        { provide: MedicationsService, useValue: mockMedicationsService },
        { provide: PatientService, useValue: mockPatientService },
        { provide: Store, useValue: mockStore },
        { provide: ToastService, useValue: mockToastService },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    mockStore.selectSignal.mockReturnValue(() => ({ userId: '123' }));
    fixture = TestBed.createComponent(RecordsPageComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  describe('effect', () => {
    it('should fetch lab results and visits when patientId is present', fakeAsync(() => {
      mockLabResultsService.getPatientLabResults.mockReturnValue(of({ data: mockLabResults }));
      mockPatientService.getPatientVisits.mockReturnValue(of(mockPaginatedVisits));

      fixture.detectChanges();
      tick();

      expect(mockLabResultsService.getPatientLabResults).toHaveBeenCalledWith('123');
      expect(mockPatientService.getPatientVisits).toHaveBeenCalled();
      expect(component['labResults']()).toEqual(mockLabResults);
      expect(component['visits']()).toEqual(mockVisits);
      expect(component['isFetchingLabResults']()).toBe(false);
      expect(component['isFetchingVisits']()).toBe(false);
    }));

    it('should not fetch when patientId is empty', fakeAsync(() => {
      mockStore.selectSignal.mockReturnValue(() => null);
      fixture = TestBed.createComponent(RecordsPageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
      tick();

      expect(mockLabResultsService.getPatientLabResults).not.toHaveBeenCalled();
      expect(mockPatientService.getPatientVisits).not.toHaveBeenCalled();
    }));
  });

  describe('fetchLabResults', () => {
    it('should fetch lab results successfully', fakeAsync(() => {
      mockLabResultsService.getPatientLabResults.mockReturnValue(of({ data: mockLabResults }));

      component['fetchLabResults']('123');
      tick();

      expect(component['labResults']()).toEqual(mockLabResults);
      expect(component['isFetchingLabResults']()).toBe(false);
    }));

    it('should handle lab results fetch error', fakeAsync(() => {
      mockLabResultsService.getPatientLabResults.mockReturnValue(
        throwError(() => new Error('Failed')),
      );
      const { operations, status, messages } = toastNotifications;

      component['fetchLabResults']('123');
      tick();

      expect(component['labResults']()).toEqual([]);
      expect(mockToastService.show).toHaveBeenCalledWith(
        operations.fail,
        status.error,
        messages.loadFailure,
      );
    }));
  });

  describe('fetchVisits', () => {
    it('should fetch visits successfully', fakeAsync(() => {
      mockPatientService.getPatientVisits.mockReturnValue(of(mockPaginatedVisits));

      component['fetchVisits']();
      tick();

      expect(component['visits']()).toEqual(mockVisits);
      expect(component['isFetchingVisits']()).toBe(false);
    }));

    it('should handle visits fetch error', fakeAsync(() => {
      mockPatientService.getPatientVisits.mockReturnValue(throwError(() => new Error('Failed')));
      const { faildOperations, status, messages } = toastNotifications;

      component['fetchVisits']();
      tick();

      expect(component['visits']()).toEqual([]);
      expect(mockToastService.show).toHaveBeenCalledWith(
        faildOperations.fetch,
        status.error,
        messages.visitFetchFailure,
      );
    }));
  });

  describe('fetchMedications', () => {
    beforeEach(() => {
      jest.clearAllMocks();
      mockStore.selectSignal.mockReturnValue(() => ({ userId: '123' }));
      mockMedicationsService.getMedications.mockReturnValue(of({ data: mockMedications }));
    });

    it('should fetch medications successfully', fakeAsync(() => {
      component['fetchMedications']();
      tick();

      expect(mockMedicationsService.getMedications).toHaveBeenCalledWith('123');
      expect(component['medications']()).toEqual(mockMedications);
      expect(component['isFetchingMedications']()).toBe(false);
    }));

    it('should handle error when fetching medications', fakeAsync(() => {
      mockMedicationsService.getMedications.mockReturnValue(throwError(() => new Error('Failed')));

      component['fetchMedications']();
      tick();

      expect(mockToastService.show).toHaveBeenCalled();
      expect(component['medications']()).toEqual([]);
    }));

    it('should not fetch if patientId is empty', () => {
      mockStore.selectSignal.mockReturnValue(() => null);
      fixture = TestBed.createComponent(RecordsPageComponent);
      component = fixture.componentInstance;

      component['fetchMedications']();

      expect(mockMedicationsService.getMedications).not.toHaveBeenCalled();
    });
  });

  describe('signals and computed properties', () => {
    it('should initialize visits as empty array', () => {
      expect(component['visits']()).toEqual([]);
    });

    it('should have initial medications as empty array', () => {
      expect(component['medications']()).toEqual([]);
    });

    it('should initialize isFetchingVisits as false', () => {
      expect(component['isFetchingVisits']()).toBe(false);
    });
  });
});
