import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PatientSupportPageComponent } from './patients-support.component';

describe('PatientSupportPageComponent', () => {
  let component: PatientSupportPageComponent;
  let fixture: ComponentFixture<PatientSupportPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatientSupportPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PatientSupportPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should render component', () => {
    expect(component).toBeTruthy();
  });
});
