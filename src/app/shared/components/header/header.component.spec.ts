import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderComponent } from './header.component';
import { UserService } from '@core/services/user/user.service';
import { Gender, UserProfile } from '@shared/models';
import { of } from 'rxjs';
import { LucideAngularModule } from 'lucide-angular';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;
  let userService: jest.Mocked<UserService>;

  const mockUserProfile: UserProfile = {
    id: '1',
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
  };

  beforeEach(async () => {
    userService = {
      getUserInfo: jest.fn(() => of({ data: mockUserProfile })),
    } as unknown as jest.Mocked<UserService>;

    await TestBed.configureTestingModule({
      imports: [HeaderComponent, LucideAngularModule],
      providers: [{ provide: UserService, useValue: userService }],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch user info on initialization', () => {
    expect(userService.getUserInfo).toHaveBeenCalled();
    expect(component['userInfo']()).toEqual(mockUserProfile);
  });

  it('should handle null user info', () => {
    userService.getUserInfo.mockReturnValueOnce(of({ data: null }));
    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component['userInfo']()).toBeNull();
  });
});
