import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';
import { PatientPageComponent } from './patient.component';

jest.mock('@shared/constants/patients', () => ({
  patients: [
    {
      id: 'AI6681',
      firstName: 'Dominga',
      lastName: 'Castiello',
      dateOfBirth: '5/16/1979',
      gender: 'Female',
      email: 'dcastiello0@cloudflare.com',
      phoneNumber: '+52 (515) 555-6738',
      address: '358 Jenna Street',
      insurance: {
        provider: 'Crooks, Purdy and Stroman',
        number: '4305741407',
      },
      emergencyContact: {
        name: 'Dominga Castiello',
        phoneNumber: '+380 (703) 985-5086',
      },
      medicalInfo: {
        bloodType: 'O-',
        height: 1.34,
        weight: 979.96,
        physician: 'Dominga Castiello',
      },
      conditions: ['Arthritis', 'Diabetes', 'Stroke', 'Depression'],
      allergies: ['Peanuts'],
    },
    {
      id: 'AV1794',
      firstName: 'Fidel',
      lastName: 'Pautot',
      dateOfBirth: '12/30/1992',
      gender: 'Male',
      email: 'fpautot1@1688.com',
      phoneNumber: '+355 (220) 356-2736',
      address: '77 Kennedy Drive',
      insurance: {
        provider: 'Hilpert-Orn',
        number: '8699127936',
      },
      emergencyContact: {
        name: 'Fidel Pautot',
        phoneNumber: '+62 (775) 691-6002',
      },
      medicalInfo: {
        bloodType: 'B-',
        height: 2.81,
        weight: 105.1,
        physician: 'Fidel Pautot',
      },
      conditions: ['Hypertension', 'Diabetes', 'Stroke', 'Depression'],
      allergies: ['Peanuts', 'Eggs'],
    },
  ],
}));

describe('PatientPageComponent', () => {
  let component: PatientPageComponent;
  let fixture: ComponentFixture<PatientPageComponent>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let mockActivatedRoute: any;

  beforeEach(async () => {
    mockActivatedRoute = {
      params: of({ id: 'AI6681' }),
      queryParamMap: of(convertToParamMap({ page: '1' })),
      queryParams: of({ page: '1' }),
    };

    await TestBed.configureTestingModule({
      imports: [PatientPageComponent],
      providers: [{ provide: ActivatedRoute, useValue: mockActivatedRoute }],
    }).compileComponents();

    fixture = TestBed.createComponent(PatientPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('constructor', () => {
    it('should set patient to null when ID does not exist in patients array', () => {
      mockActivatedRoute.params = of({ id: 'nonExistingPatientId' });
      fixture = TestBed.createComponent(PatientPageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();

      expect(component['patient']()).toBeNull();
      expect(component['patient']()).toBe(null);
    });

    it('should handle empty route params', () => {
      mockActivatedRoute.params = of({});
      fixture = TestBed.createComponent(PatientPageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();

      expect(component['patient']()).toBeNull();
      expect(component['patientId']()).toBe('');
    });

    it('should handle undefined route params', () => {
      mockActivatedRoute.params = of(undefined);
      fixture = TestBed.createComponent(PatientPageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();

      expect(component['patient']()).toBeNull();
      expect(component['patientId']()).toBe('');
    });
  });
});
