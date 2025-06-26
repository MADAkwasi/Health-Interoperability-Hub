import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { PatientVisitsComponent } from './patient-visits.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { DatePipe } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { PaginationComponent } from '@shared/components/pagination/pagination.component';
import { ActivatedRoute, convertToParamMap, RouterModule } from '@angular/router';
import { of } from 'rxjs';

describe('PatientVisitsComponent', () => {
  let component: PatientVisitsComponent;
  let fixture: ComponentFixture<PatientVisitsComponent>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let mockActivatedRoute: any;

  const mockVisits = [
    { id: '1', date: new Date('2023-01-01'), doctor: 'Dr. Smith', notes: 'Initial consultation' },
    { id: '2', date: new Date('2023-02-01'), doctor: 'Dr. Johnson', notes: 'Follow-up' },
    { id: '3', date: new Date('2023-03-01'), doctor: 'Dr. Williams', notes: 'Checkup' },
    { id: '4', date: new Date('2023-04-01'), doctor: 'Dr. Brown', notes: 'Vaccination' },
    { id: '5', date: new Date('2023-05-01'), doctor: 'Dr. Davis', notes: 'Annual physical' },
  ];

  beforeEach(async () => {
    mockActivatedRoute = {
      queryParams: of({ page: '1' }),
      queryParamMap: of(convertToParamMap({ page: '1' })),
    };

    await TestBed.configureTestingModule({
      imports: [
        PatientVisitsComponent,
        ButtonComponent,
        DatePipe,
        LucideAngularModule,
        PaginationComponent,
        RouterModule,
      ],
      providers: [{ provide: ActivatedRoute, useValue: mockActivatedRoute }],
    }).compileComponents();

    fixture = TestBed.createComponent(PatientVisitsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('visits', mockVisits);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(component['currentPage']()).toBe(1);
    expect(component['pageItems']().length).toBe(4);
  });

  it('should correctly paginate visits', () => {
    expect(component['pageItems']().length).toBe(4);
    expect(component['pageItems']()[0].id).toBe('1');
    expect(component['pageItems']()[3].id).toBe('4');

    component['currentPage'].set(2);
    fixture.detectChanges();

    expect(component['pageItems']().length).toBe(1);
    expect(component['pageItems']()[0].id).toBe('5');
  });

  it('should handle invalid page numbers from query params', () => {
    mockActivatedRoute.queryParams = of({ page: 'invalid' });
    fixture.detectChanges();
    expect(component['currentPage']()).toBe(1);

    mockActivatedRoute.queryParams = of({ page: '-1' });
    fixture.detectChanges();
    expect(component['currentPage']()).toBe(1);
  });

  it('should update currentPage from query params', fakeAsync(() => {
    mockActivatedRoute.queryParams = of({ page: '2' });

    fixture = TestBed.createComponent(PatientVisitsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('visits', mockVisits);
    fixture.detectChanges();

    tick();

    expect(component['currentPage']()).toBe(2);
  }));

  it('should handle empty visits input', () => {
    fixture.componentRef.setInput('visits', []);
    fixture.detectChanges();

    expect(component['pageItems']().length).toBe(0);
  });

  it('should display correct icons', () => {
    expect(component['icons']).toEqual({
      Calendar: expect.anything(),
      User: expect.anything(),
      FileText: expect.anything(),
    });
  });

  it('should handle page number parsing from query params', fakeAsync(() => {
    mockActivatedRoute.queryParams = of({ page: '2' });
    fixture = TestBed.createComponent(PatientVisitsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('visits', mockVisits);
    fixture.detectChanges();
    tick();
    expect(component['currentPage']()).toBe(2);

    mockActivatedRoute.queryParams = of({});
    fixture = TestBed.createComponent(PatientVisitsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('visits', mockVisits);
    fixture.detectChanges();
    tick();
    expect(component['currentPage']()).toBe(1);

    mockActivatedRoute.queryParams = of(undefined);
    fixture = TestBed.createComponent(PatientVisitsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('visits', mockVisits);
    fixture.detectChanges();
    tick();
    expect(component['currentPage']()).toBe(1);

    mockActivatedRoute.queryParams = of({ page: 'invalid' });
    fixture = TestBed.createComponent(PatientVisitsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('visits', mockVisits);
    fixture.detectChanges();
    tick();
    expect(component['currentPage']()).toBe(1);

    mockActivatedRoute.queryParams = of({ page: '-1' });
    fixture = TestBed.createComponent(PatientVisitsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('visits', mockVisits);
    fixture.detectChanges();
    tick();
    expect(component['currentPage']()).toBe(1);
  }));
});
