import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LabResultsComponent } from './lab-results.component';

describe('LabResultsComponent', () => {
  let component: LabResultsComponent;
  let fixture: ComponentFixture<LabResultsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LabResultsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LabResultsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('labs', []);
    fixture.componentRef.setInput('isFetching', false);

    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });
});
