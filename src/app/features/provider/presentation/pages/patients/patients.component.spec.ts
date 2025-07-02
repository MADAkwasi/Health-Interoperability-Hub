import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { PatientsPageComponent } from './patients.component';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { provideHttpClient } from '@angular/common/http';
import { PatientService } from '@core/services/patient/patient.service';
import { ToastService } from '@core/services/toast/toast.service';
import { PaginatedPatientResponse, PatientResponse } from '@shared/models/patient';
import { toastNotifications } from '@shared/constants/toast';

describe('PatientsPageComponent', () => {
  let component: PatientsPageComponent;
  let fixture: ComponentFixture<PatientsPageComponent>;
  let navigateMock: jest.Mock;
  let patientServiceMock: jest.Mocked<PatientService>;
  let toastServiceMock: jest.Mocked<ToastService>;

  const mockPatients: PatientResponse[] = [
    {
      id: '1',
      firstName: 'John',
      lastName: 'Doe',
      email: 'jonedoe@example.com',
      dateOfBirth: '11/12/2321',
      phoneNumber: '1234567890',
      hasConsent: true,
    },
    {
      id: '2',
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'janesmith@example.com',
      dateOfBirth: '11/12/2321',
      phoneNumber: '1234567890',
      hasConsent: false,
    },
  ];

  const mockPaginatedResponse: PaginatedPatientResponse = {
    content: mockPatients,
    totalElements: 2,
    page: 1,
    size: 10,
    totalPages: 1,
    last: true,
  };

  beforeEach(async () => {
    navigateMock = jest.fn();
    patientServiceMock = {
      getAllPatients: jest.fn(() => of(mockPaginatedResponse)),
      getPatientBySearch: jest.fn(() => of(mockPaginatedResponse)),
      requestAccess: jest.fn(() => of(void 0)),
    } as unknown as jest.Mocked<PatientService>;

    toastServiceMock = {
      show: jest.fn(),
    } as unknown as jest.Mocked<ToastService>;

    await TestBed.configureTestingModule({
      imports: [PatientsPageComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            queryParams: of({ page: '1' }),
            queryParamMap: of(convertToParamMap({ page: '1' })),
          },
        },
        {
          provide: Router,
          useValue: {
            navigate: navigateMock,
          },
        },
        {
          provide: PatientService,
          useValue: patientServiceMock,
        },
        {
          provide: ToastService,
          useValue: toastServiceMock,
        },
        provideHttpClient(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PatientsPageComponent);
    component = fixture.componentInstance;
  });

  it('should render the patients page', () => {
    expect(component).toBeTruthy();
  });

  describe('initial patient loading', () => {
    it('should load patients on init', fakeAsync(() => {
      patientServiceMock.getAllPatients.mockReturnValue(of(mockPaginatedResponse));
      fixture.detectChanges();
      tick();

      expect(patientServiceMock.getAllPatients).toHaveBeenCalled();
      expect(component['patients']()).toEqual(mockPatients);
    }));
  });

  describe('handlePatientSearch', () => {
    it('should search patients with valid keyword', fakeAsync(() => {
      const searchValue = 'John';
      patientServiceMock.getPatientBySearch.mockReturnValue(of(mockPaginatedResponse));

      component['searchKeyword']().setValue(searchValue);
      component['handlePatientSearch']();
      tick();

      expect(patientServiceMock.getPatientBySearch).toHaveBeenCalledWith(searchValue);
      expect(component['patients']()).toEqual(mockPatients);
    }));

    it('should not search with empty keyword', () => {
      component['searchKeyword']().setValue('');
      component['handlePatientSearch']();

      expect(patientServiceMock.getPatientBySearch).not.toHaveBeenCalled();
    });

    it('should handle search error', fakeAsync(() => {
      const searchValue = 'John';
      patientServiceMock.getPatientBySearch.mockReturnValue(
        throwError(() => new Error('Search failed')),
      );

      component['searchKeyword']().setValue(searchValue);
      component['handlePatientSearch']();
      tick();

      expect(component['patients']()).toEqual([]);
    }));
  });

  describe('handleViewRecords', () => {
    beforeEach(() => {
      patientServiceMock.getAllPatients.mockReturnValue(of(mockPaginatedResponse));
      fixture.detectChanges();
    });

    it('should navigate if patient has consent', () => {
      const patientId = '1';
      component['handleViewRecords'](patientId);

      expect(navigateMock).toHaveBeenCalledWith(['/provider/patients', patientId]);
    });

    it('should request access if patient has no consent', fakeAsync(() => {
      const patientId = '2';
      patientServiceMock.requestAccess.mockReturnValue(of(void 0));

      component['handleViewRecords'](patientId);
      tick();

      expect(patientServiceMock.requestAccess).toHaveBeenCalledWith(patientId);
      expect(toastServiceMock.show).toHaveBeenCalledWith(
        toastNotifications.operations.request,
        toastNotifications.status.error,
      );
    }));

    it('should handle request access error', fakeAsync(() => {
      const patientId = '2';
      patientServiceMock.requestAccess.mockReturnValue(
        throwError(() => new Error('Request failed')),
      );

      component['handleViewRecords'](patientId);
      tick();

      expect(toastServiceMock.show).toHaveBeenCalledWith(
        toastNotifications.operations.actionFail,
        toastNotifications.status.error,
      );
    }));
  });
});
