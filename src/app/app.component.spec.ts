import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { loadUserProfile } from '@core/store';
import { MockStore, provideMockStore } from '@ngrx/store/testing';
import { Gender, UserProfile } from '@shared/models';

const mockUserProfile: UserProfile = {
  id: '1',
  userId: '1234567890',
  firstName: 'John',
  lastName: 'Doe',
  email: 'john@example.com',
  phoneNumber: '+1234567890',
  dateOfBirth: '11/11/1111',
  bio: '',
  gender: Gender.Male,
  profilePictureUrl: '',
  residentialAddress: 'Nowhere',
  twoFactorEnabled: false,
  twoFactorMethod: 'EMAIL',
  roles: [],
  title: 'Mr.',
  department: 'General',
  licenseNumber: '12345',
};

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;
  let store: MockStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideMockStore({
          initialState: {
            user: {
              data: mockUserProfile,
              loading: false,
              error: null,
            },
          },
        }),
      ],
    }).compileComponents();

    store = TestBed.inject(MockStore);
    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it('should dispatch loadUserProfile on init', () => {
    const dispatchSpy = jest.spyOn(store, 'dispatch');
    component.ngOnInit();
    expect(dispatchSpy).toHaveBeenCalledWith(loadUserProfile());
  });
});
