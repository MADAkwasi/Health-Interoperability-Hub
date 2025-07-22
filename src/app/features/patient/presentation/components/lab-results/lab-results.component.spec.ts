import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LabResultsComponent } from './lab-results.component';
import { LabResultsService } from '@core/services/lab-results/lab-results.service';
import { ToastService } from '@core/services/toast/toast.service';
import { of, throwError } from 'rxjs';
import { LabResultsData } from '@shared/models/labResults';
import { ButtonComponent } from '@shared/components';
import { ThemedLoaderComponent } from '@shared/components/themed-loader/themed-loader.component';
import { DatePipe } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

describe('LabResultsComponent', () => {
  let component: LabResultsComponent;
  let fixture: ComponentFixture<LabResultsComponent>;
  let labResultsService: Partial<LabResultsService>;
  let toastService: Partial<ToastService>;

  const mockLabData: LabResultsData[] = [
    {
      id: 1,
      labTest: 'Blood Test',
      resultDate: '2023-01-01',
      value: '5.4',
      unit: 'mmol/L',
      referenceRange: '3.5-6.0',
    },
  ];

  beforeEach(async () => {
    labResultsService = {
      downloadLabResult: jest.fn().mockReturnValue(of(new Blob())),
    };

    toastService = {
      show: jest.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [
        LucideAngularModule,
        LabResultsComponent,
        ButtonComponent,
        ThemedLoaderComponent,
        DatePipe,
      ],
      providers: [
        { provide: LabResultsService, useValue: labResultsService },
        { provide: ToastService, useValue: toastService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LabResultsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('labs', mockLabData);
    fixture.componentRef.setInput('isFetching', false);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('toggleViewingActions', () => {
    it('should set contextMenuIndex to index when different', () => {
      component['toggleViewingActions'](0);
      expect(component['contextMenuIndex']()).toBe(0);
    });

    it('should set contextMenuIndex to null when same index', () => {
      component['toggleViewingActions'](0);
      component['toggleViewingActions'](0);
      expect(component['contextMenuIndex']()).toBeNull();
    });
  });

  describe('handleDocumentClick', () => {
    it('should close menu when clicking outside', () => {
      component['toggleViewingActions'](0);
      expect(component['contextMenuIndex']()).toBe(0);

      const mockEvent = {
        target: document.createElement('div'),
        stopPropagation: jest.fn(),
      } as unknown as MouseEvent;

      component['handleDocumentClick'](mockEvent);
      expect(component['contextMenuIndex']()).toBeNull();
    });

    it('should not close menu when clicking action button', () => {
      component['toggleViewingActions'](0);
      const actionButton = document.createElement('button');
      actionButton.setAttribute('title', 'actions-btn');

      const mockEvent = {
        target: actionButton,
        stopPropagation: jest.fn(),
      } as unknown as MouseEvent;

      component['handleDocumentClick'](mockEvent);
      expect(component['contextMenuIndex']()).toBe(0);
    });
  });

  describe('downloadResult', () => {
    it('should call download service and handle success', () => {
      component['downloadResult'](1);
      expect(labResultsService.downloadLabResult).toHaveBeenCalledWith(1);
      expect(component['isDownloading']()).toBe(false);
    });

    it('should handle download error', () => {
      (labResultsService.downloadLabResult as jest.Mock).mockReturnValue(
        throwError(() => new Error('Failed')),
      );
      component['downloadResult'](1);
      expect(toastService.show).toHaveBeenCalled();
      expect(component['isDownloading']()).toBe(false);
    });

    it('should set isDownloading to true during download', () => {
      (labResultsService.downloadLabResult as jest.Mock).mockImplementation(() => {
        expect(component['isDownloading']()).toBe(true);
        return of(new Blob());
      });
      component['downloadResult'](1);
    });
  });
});
