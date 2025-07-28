import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccountSupportPageComponent } from './account-support.component';

describe('AccountSupportPageComponent', () => {
  let component: AccountSupportPageComponent;
  let fixture: ComponentFixture<AccountSupportPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountSupportPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AccountSupportPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should render component', () => {
    expect(component).toBeTruthy();
  });
});
