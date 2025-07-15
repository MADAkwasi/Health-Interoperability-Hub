import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { VitalsHistoryComponent } from './vitals-history.component';

describe('MedicationsComponent', () => {
  let component: VitalsHistoryComponent;
  let fixture: ComponentFixture<VitalsHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VitalsHistoryComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(VitalsHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
