import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { RecordsPageComponent } from './records.component';
import { LabResultsService } from '@core/services/lab-results/lab-results.service';
import { Store } from '@ngrx/store';
import { ToastService } from '@core/services/toast/toast.service';
import { of, throwError } from 'rxjs';
import { LabResultsData } from '@shared/models/labResults';
import { MedicationsData } from '@shared/models/medications';
import { MedicationsService } from '@core/services/medications/medications.service';

describe('RecordsPageComponent', () => {
  let component: RecordsPageComponent;
  let fixture: import('@angular/core/testing').ComponentFixture<RecordsPageComponent>;
  let mockLabResultsService: jest.Mocked<LabResultsService>;
  let mockMedicationsService: jest.Mocked<MedicationsService>;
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

  beforeEach(async () => {
    mockLabResultsService = {
      getPatientLabResults: jest.fn().mockReturnValue(of({ data: [] })),
    } as unknown as jest.Mocked<LabResultsService>;

    mockMedicationsService = {
      getMedications: jest.fn().mockReturnValue(of({ data: [] })),
    } as unknown as jest.Mocked<MedicationsService>;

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

  describe('ngOnInit', () => {
    it('should call fetchLabResults and fetchMedications on initialization', () => {
      const fetchLabSpy = jest.spyOn(component, 'fetchLabResults');
      const fetchMedSpy = jest.spyOn(component, 'fetchMedications');
      fixture.detectChanges();
      expect(fetchLabSpy).toHaveBeenCalled();
      expect(fetchMedSpy).toHaveBeenCalled();
    });
  });

  describe('fetchLabResults', () => {
    beforeEach(() => {
      jest.clearAllMocks();
      mockStore.selectSignal.mockReturnValue(() => ({ userId: '123' }));
      mockLabResultsService.getPatientLabResults.mockReturnValue(of({ data: mockLabResults }));
    });

    it('should fetch lab results successfully', fakeAsync(() => {
      component['fetchLabResults']();
      tick();
      expect(mockLabResultsService.getPatientLabResults).toHaveBeenCalledWith('123');
      expect(component['labResults']()).toEqual(mockLabResults);
      expect(component['isFetchingLabResults']()).toBe(false);
    }));

    it('should handle error when fetching lab results', fakeAsync(() => {
      mockLabResultsService.getPatientLabResults.mockReturnValue(
        throwError(() => new Error('Failed')),
      );
      component['fetchLabResults']();
      tick();
      expect(mockToastService.show).toHaveBeenCalled();
      expect(component['labResults']()).toEqual([]);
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
    it('should have initial medications as empty array', () => {
      expect(component['medications']()).toEqual([]);
    });

    it('should have initial isFetchingMedications as false', () => {
      expect(component['isFetchingMedications']()).toBe(false);
    });

    it('should return patientId from store', () => {
      expect(component['patientId']()).toBe('123');
    });
  });
});
