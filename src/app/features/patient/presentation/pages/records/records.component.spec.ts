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
      selectSignal: jest.fn().mockReturnValue(() => ({ id: '123' })),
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

    fixture = TestBed.createComponent(RecordsPageComponent);
    component = fixture.componentInstance;
    // Delay fixture.detectChanges() until specific tests to control ngOnInit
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
      mockStore.selectSignal.mockReturnValue(() => ({ id: '123' }));
      mockLabResultsService.getPatientLabResults.mockReturnValue(of({ data: [] }));
    });

    it('should handle error when fetching lab results', fakeAsync(() => {
      mockLabResultsService.getPatientLabResults.mockReturnValue(
        throwError(() => new Error('Failed')),
      );
      const { operations, status, messages } = toastNotifications;

      component['fetchLabResults']();
      tick();
      fixture.detectChanges();

      expect(component['isFetchingLabResults']()).toBe(false);
      expect(component['labResults']()).toEqual([]);
      expect(mockToastService.show).toHaveBeenCalledWith(
        operations.fail,
        status.error,
        messages.loadFailure,
      );
    }));

    it('should set isFetchingLabResults to false after completion (success or error)', fakeAsync(() => {
      mockLabResultsService.getPatientLabResults.mockReturnValueOnce(of({ data: mockLabResults }));
      component['fetchLabResults']();
      tick();
      fixture.detectChanges();
      expect(component['isFetchingLabResults']()).toBe(false);

      mockLabResultsService.getPatientLabResults.mockReturnValueOnce(
        throwError(() => new Error('Failed')),
      );
      component['fetchLabResults']();
      tick();
      fixture.detectChanges();
      expect(component['isFetchingLabResults']()).toBe(false);
    }));
  });

  describe('computed and signal properties', () => {
    it('should return patientId from store', () => {
      mockStore.selectSignal.mockReset();
      mockStore.selectSignal.mockReturnValue(() => ({ id: '123', name: 'John Doe' }));
      fixture.detectChanges();
      expect(component['patientId']()).toBe('123');
    });

    it('should handle null patient when computing patientId', () => {
      mockStore.selectSignal.mockReset();
      mockStore.selectSignal.mockReturnValue(() => null);
      fixture = TestBed.createComponent(RecordsPageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
      expect(component['patientId']()).toBe('');
    });

    it('should have ArrowDownToLine icon available', () => {
      expect(component['icons'].ArrowDownToLine).toBeDefined();
    });
  });
});
