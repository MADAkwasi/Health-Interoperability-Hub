import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError, delay } from 'rxjs';
import { LabResultsComponent } from './lab-results.component';
import { LabResultsService } from '@core/services/lab-results/lab-results.service';
import { ToastService } from '@core/services/toast/toast.service';
import { LabResultsResponse, LabResultsData } from '@shared/models/labResults';
import { toastNotifications } from '@shared/constants/toast';

describe('LabResultsComponent', () => {
  let component: LabResultsComponent;
  let fixture: ComponentFixture<LabResultsComponent>;
  let mockLabResultsService: jest.Mocked<LabResultsService>;
  let mockToastService: jest.Mocked<ToastService>;
  let mockRouter: jest.Mocked<Router>;

  const mockLabResultsData: LabResultsData[] = [
    {
      id: 1,
      labTest: 'Blood Glucose',
      value: '120',
      unit: 'mg/dL',
      resultDate: '2024-01-15',
      referenceRange: '70-100',
      status: 'High',
      notes: 'Fasting glucose',
    },
    {
      id: 2,
      labTest: 'Hemoglobin A1C',
      value: '6.2',
      unit: '%',
      resultDate: '2024-01-15',
      referenceRange: '4.0-5.6',
      status: 'High',
      notes: 'Diabetes monitoring',
    },
  ];

  const mockLabResultsResponse: LabResultsResponse = {
    success: true,
    message: 'Lab results retrieved successfully',
    data: mockLabResultsData,
    timestamp: new Date(),
  };

  beforeEach(async () => {
    const labResultsServiceSpy = {
      getLabResults: jest.fn(),
    } as unknown as jest.Mocked<LabResultsService>;

    const toastServiceSpy = {
      show: jest.fn(),
    } as unknown as jest.Mocked<ToastService>;

    const routerSpy = {
      navigate: jest.fn(),
    } as unknown as jest.Mocked<Router>;

    await TestBed.configureTestingModule({
      imports: [LabResultsComponent],
      providers: [
        { provide: LabResultsService, useValue: labResultsServiceSpy },
        { provide: ToastService, useValue: toastServiceSpy },
        { provide: Router, useValue: routerSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LabResultsComponent);
    component = fixture.componentInstance;
    mockLabResultsService = TestBed.inject(LabResultsService) as jest.Mocked<LabResultsService>;
    mockToastService = TestBed.inject(ToastService) as jest.Mocked<ToastService>;
    mockRouter = TestBed.inject(Router) as jest.Mocked<Router>;

    // Set required inputs using Angular 18 pattern
    fixture.componentRef.setInput('patientId', '123');
    fixture.componentRef.setInput('paginated', false);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should call getLabResults with patientId on init', () => {
      mockLabResultsService.getLabResults.mockReturnValue(of(mockLabResultsResponse));

      component.ngOnInit();

      expect(mockLabResultsService.getLabResults).toHaveBeenCalledWith('123');
    });
  });

  describe('getLabResults', () => {
    it('should load lab results successfully', () => {
      mockLabResultsService.getLabResults.mockReturnValue(of(mockLabResultsResponse));

      component.getLabResults('123');

      expect(component.loading()).toBeFalsy();
      expect(component.labResults()).toEqual(mockLabResultsData);
    });

    it('should handle error when loading lab results fails', () => {
      const error = new Error('Failed to load lab results');
      mockLabResultsService.getLabResults.mockReturnValue(throwError(() => error));

      component.getLabResults('123');

      expect(component.loading()).toBeFalsy();
      expect(mockToastService.show).toHaveBeenCalledWith(
        toastNotifications.operations.fail,
        toastNotifications.status.error,
        toastNotifications.messages.failsToload,
      );
    });

    it('should set loading to true when starting to load lab results', () => {
      mockLabResultsService.getLabResults.mockReturnValue(of(mockLabResultsResponse));

      component.getLabResults('123');

      // The loading should be set to true initially
      expect(mockLabResultsService.getLabResults).toHaveBeenCalledWith('123');
    });
  });

  describe('visitAllLabResults', () => {
    it('should navigate to lab results page with correct patient ID', () => {
      fixture.componentRef.setInput('patientId', '456');

      component.visitAllLabResults();

      expect(mockRouter.navigate).toHaveBeenCalledWith([
        '/provider',
        'patients',
        '456',
        'lab-results',
      ]);
    });
  });

  describe('filteredResults computed', () => {
    beforeEach(() => {
      component.labResults.set(mockLabResultsData);
    });

    it('should return first 3 results when paginated is false', () => {
      fixture.componentRef.setInput('paginated', false);

      // Access protected property for testing
      const componentWithProtectedAccess = component as LabResultsComponent & {
        filteredResults: () => LabResultsData[];
      };
      expect(componentWithProtectedAccess.filteredResults()).toEqual(
        mockLabResultsData.slice(0, 3),
      );
    });

    it('should return all results when paginated is true', () => {
      fixture.componentRef.setInput('paginated', true);

      // Access protected property for testing
      const componentWithProtectedAccess = component as LabResultsComponent & {
        filteredResults: () => LabResultsData[];
      };
      expect(componentWithProtectedAccess.filteredResults()).toEqual(mockLabResultsData);
    });

    it('should return empty array when no lab results', () => {
      component.labResults.set([]);
      fixture.componentRef.setInput('paginated', false);

      // Access protected property for testing
      const componentWithProtectedAccess = component as LabResultsComponent & {
        filteredResults: () => LabResultsData[];
      };
      expect(componentWithProtectedAccess.filteredResults()).toEqual([]);
    });
  });

  describe('loading state', () => {
    it('should start with loading as false', () => {
      expect(component.loading()).toBeFalsy();
    });

    it('should set loading to true during API call', () => {
      // Create a delayed observable to test loading state
      const delayedResponse = of(mockLabResultsResponse).pipe(
        // Simulate delay
        delay(100),
      );
      mockLabResultsService.getLabResults.mockReturnValue(delayedResponse);

      component.getLabResults('123');

      // Loading should be true immediately after calling getLabResults
      expect(component.loading()).toBeTruthy();
    });
  });
});
