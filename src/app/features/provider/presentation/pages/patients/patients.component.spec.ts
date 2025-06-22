import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PatientsPageComponent } from './patients.component';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { of } from 'rxjs';

describe('PatientsPageComponent', () => {
  let component: PatientsPageComponent;
  let fixture: ComponentFixture<PatientsPageComponent>;
  let navigateMock: jest.Mock;

  beforeEach(async () => {
    navigateMock = jest.fn();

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
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PatientsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should render the patients page', () => {
    expect(component).toBeTruthy();
  });
});
