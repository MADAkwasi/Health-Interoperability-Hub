import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { RecordsPageComponent } from './records.component';
import { LabResultsService } from '@core/services/lab-results/lab-results.service';
import { Store } from '@ngrx/store';
import { ToastService } from '@core/services/toast/toast.service';
import { of, throwError } from 'rxjs';
import { LabResultsData } from '@shared/models/labResults';
import { toastNotifications } from '@shared/constants/toast';

describe('RecordsPageComponent', () => {
  let component: RecordsPageComponent;
  let fixture: import('@angular/core/testing').ComponentFixture<RecordsPageComponent>;
  let mockLabResultsService: jest.Mocked<LabResultsService>;
  let mockStore: jest.Mocked<Store>;
  let mockToastService: jest.Mocked<ToastService>;

  const mockLabResults: LabResultsData[] = [
    { id: 1, labTest: 'Blood Test', resultDate: '2023-01-01', value: '' },
    { id: 2, labTest: 'Urine Test', resultDate: '2023-02-01', value: '' },
  ];

  beforeEach(async () => {
    mockLabResultsService = {
      getPatientLabResults: jest.fn().mockReturnValue(of({ data: [] })),
    } as unknown as jest.Mocked<LabResultsService>;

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
        { provide: Store, useValue: mockStore },
        { provide: ToastService, useValue: mockToastService },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    // Default mock for most tests
    mockStore.selectSignal.mockReturnValue(() => ({ userId: '123' }));
    fixture = TestBed.createComponent(RecordsPageComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should call fetchLabResults on initialization', () => {
      const fetchSpy = jest.spyOn(component, 'fetchLabResults');
      fixture.detectChanges();
      expect(fetchSpy).toHaveBeenCalled();
    });
  });

  describe('fetchLabResults', () => {
    beforeEach(() => {
      jest.clearAllMocks();
      mockStore.selectSignal.mockReturnValue(() => ({ userId: '123' }));
      mockLabResultsService.getPatientLabResults.mockReturnValue(of({ data: [] }));
    });

    it('should fetch lab results successfully and update labResults signal', fakeAsync(() => {
      mockLabResultsService.getPatientLabResults.mockReturnValue(of({ data: mockLabResults }));
      component['fetchLabResults']();
      tick();
      fixture.detectChanges();
      expect(mockLabResultsService.getPatientLabResults).toHaveBeenCalledWith('123');
      expect(component['labResults']()).toEqual(mockLabResults);
      expect(component['isFetchingLabResults']()).toBe(false);
      expect(mockToastService.show).not.toHaveBeenCalled();
    }));

    it('should handle error when fetching lab results', fakeAsync(() => {
      mockLabResultsService.getPatientLabResults.mockReturnValue(
        throwError(() => new Error('Failed')),
      );
      const { operations, status, messages } = toastNotifications;

      component['fetchLabResults']();
      tick();
      fixture.detectChanges();

      expect(mockLabResultsService.getPatientLabResults).toHaveBeenCalledWith('123');
      expect(component['isFetchingLabResults']()).toBe(false);
      expect(component['labResults']()).toEqual([]);
      expect(mockToastService.show).toHaveBeenCalledWith(
        operations.fail,
        status.error,
        messages.loadFailure,
      );
    }));

    it('should set isFetchingLabResults to true during fetch', fakeAsync(() => {
      mockLabResultsService.getPatientLabResults.mockImplementation(() => {
        expect(component['isFetchingLabResults']()).toBe(true);
        return of({ data: mockLabResults });
      });
      component['fetchLabResults']();
      tick();
      expect(component['isFetchingLabResults']()).toBe(false);
    }));
  });

  describe('computed and signal properties', () => {
    beforeEach(() => {
      jest.clearAllMocks();
    });

    it('should return patientId from store', () => {
      mockStore.selectSignal.mockImplementation(() => () => ({ userId: '123', name: 'John Doe' }));
      fixture = TestBed.createComponent(RecordsPageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
      expect(component['patientId']()).toBe('123');
    });

    it('should handle null patient when computing patientId', () => {
      mockStore.selectSignal.mockImplementation(() => () => null);
      fixture = TestBed.createComponent(RecordsPageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
      expect(component['patientId']()).toBe('');
    });

    it('should handle empty patient object when computing patientId', () => {
      mockStore.selectSignal.mockImplementation(() => () => ({}));
      fixture = TestBed.createComponent(RecordsPageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
      expect(component['patientId']()).toBe('');
    });

    it('should handle undefined userId in patient object', () => {
      mockStore.selectSignal.mockImplementation(() => () => ({ userId: undefined }));
      fixture = TestBed.createComponent(RecordsPageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
      expect(component['patientId']()).toBe('');
    });

    it('should have initial labResults as empty array', () => {
      expect(component['labResults']()).toEqual([]);
    });

    it('should have initial isFetchingLabResults as false', () => {
      expect(component['isFetchingLabResults']()).toBe(false);
    });

    it('should have ArrowDownToLine icon available', () => {
      expect(component['icons'].ArrowDownToLine).toBeDefined();
    });

    it('should not mutate labResults signal unexpectedly', () => {
      const initialLabResults = component['labResults']();
      component['labResults'].set(mockLabResults);
      expect(component['labResults']()).toEqual(mockLabResults);
      component['labResults'].set(initialLabResults);
      expect(component['labResults']()).toEqual([]);
    });
  });
});
