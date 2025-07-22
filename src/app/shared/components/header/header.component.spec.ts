import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderComponent } from './header.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { loadUserProfile } from '@core/store';
import { LucideAngularModule } from 'lucide-angular';
import { UserProfile, Gender } from '@shared/models';
import { Router } from '@angular/router';
import { AuthService } from '@core/services/auth/auth.service';
import { of } from 'rxjs';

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
  title: 'Mr.',
  department: 'General',
  licenseNumber: '12345',
};

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;
  let store: MockStore;
  let router: Router;
  let authService: AuthService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderComponent, LucideAngularModule],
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
        {
          provide: Router,
          useValue: {
            navigate: jest.fn(),
          },
        },
        {
          provide: AuthService,
          useValue: {
            logout: jest.fn(),
          },
        },
      ],
    }).compileComponents();

    store = TestBed.inject(MockStore);
    router = TestBed.inject(Router);
    authService = TestBed.inject(AuthService);
    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should dispatch loadUserProfile on init', () => {
    const dispatchSpy = jest.spyOn(store, 'dispatch');
    component.ngOnInit();
    expect(dispatchSpy).toHaveBeenCalledWith(loadUserProfile());
  });

  it('should render user name from store', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('John Doe');
  });

  it('should handle null user data gracefully', () => {
    store.setState({
      user: {
        data: null,
        loading: false,
        error: null,
      },
    });
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).not.toContain('John Doe');
  });

  describe('toggleMenu', () => {
    it('should toggle isMenuOpen signal', () => {
      expect(component['isMenuOpen']()).toBe(false);
      component['toggleMenu']();
      // Using jest.runAllTimers() to handle the setTimeout
      jest.runAllTimers();
      expect(component['isMenuOpen']()).toBe(true);
      component['toggleMenu']();
      jest.runAllTimers();
      expect(component['isMenuOpen']()).toBe(false);
    });
  });

  describe('handleProfileNavigate', () => {
    it('should navigate to profile page and close menu', () => {
      component['isMenuOpen'].set(true);
      component['handleProfileNavigate']();

      expect(router.navigate).toHaveBeenCalledWith(['/patient/account']);
      expect(component['isMenuOpen']()).toBe(false);
    });
  });

  describe('handleLogout', () => {
    it('should call authService.logout, navigate to login and close menu', () => {
      authService.logout = jest.fn().mockReturnValue(of({}));

      component['isMenuOpen'].set(true);
      component['handleLogout']();

      expect(authService.logout).toHaveBeenCalled();
      expect(router.navigate).toHaveBeenCalledWith([component['endpoints'].login]);
      expect(component['isMenuOpen']()).toBe(false);
    });
  });

  describe('onDocumentClick', () => {
    it('should close menu when clicking outside and menu is open', () => {
      component['isMenuOpen'].set(true);

      const mockElementRef = {
        nativeElement: {
          contains: jest.fn().mockReturnValue(false),
        },
      };
      jest.spyOn(component, 'menuRef').mockReturnValue(mockElementRef);

      component['onDocumentClick']({ target: {} } as MouseEvent);

      expect(component['isMenuOpen']()).toBe(false);
      expect(mockElementRef.nativeElement.contains).toHaveBeenCalledWith({});
    });

    it('should do nothing when menu is already closed', () => {
      component['isMenuOpen'].set(false);
      component['onDocumentClick']({ target: {} } as MouseEvent);
      expect(component['isMenuOpen']()).toBe(false);
    });
  });
});

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});
