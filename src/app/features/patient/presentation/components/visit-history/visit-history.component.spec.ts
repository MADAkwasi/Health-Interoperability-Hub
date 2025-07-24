import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VisitHistoryComponent } from './visit-history.component';

describe('VisitHistoryComponent', () => {
  let component: VisitHistoryComponent;
  let fixture: ComponentFixture<VisitHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisitHistoryComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(VisitHistoryComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('visits', []);
    fixture.componentRef.setInput('isFetching', false);

    fixture.detectChanges();
  });

  it('should render components', () => {
    expect(component).toBeTruthy();
  });
});
