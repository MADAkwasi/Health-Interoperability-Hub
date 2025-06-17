import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PatientsPageComponent } from './patients.component';

describe('PatientsPageComponent', () => {
  let component: PatientsPageComponent;
  let fixture: ComponentFixture<PatientsPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatientsPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PatientsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should render the patients page', () => {
    expect(component).toBeTruthy();
  });
});
