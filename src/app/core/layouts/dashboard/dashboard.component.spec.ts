/* eslint-disable @typescript-eslint/no-explicit-any */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import {
  adminDashboardNavigation,
  providerDashboardNavigation,
  patientHelpSupportNavigation,
  providerHelpSupportNavigation,
} from '@shared/constants/dashboard';
import { By } from '@angular/platform-browser';
import { UserRole } from '@shared/models/userRoles';
import { AuthService } from '@core/services/auth/auth.service';
import { UserService } from '@core/services/user/user.service';
import { provideHttpClient } from '@angular/common/http';
import { of, Subject } from 'rxjs';
import { endpoints } from '@shared/constants/endpoints';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { mockUserProfile } from '@shared/constants/user';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let routerEventsSubject: Subject<any>;
  let mockRouter: any;
  let scrollContainer: HTMLElement;
  let store: MockStore;

  beforeEach(async () => {
    routerEventsSubject = new Subject();

    mockRouter = {
      events: routerEventsSubject.asObservable(),
      url: '/test',
      navigate: jest.fn().mockResolvedValue(true),
      routerState: {
        snapshot: {
          root: {},
        },
      },
      createUrlTree: jest.fn(),
      serializeUrl: jest.fn(),
      isActive: jest.fn().mockImplementation((route: string) => {
        return route === '/test' || route === '/help';
      }),
    };

    await TestBed.configureTestingModule({
      imports: [DashboardComponent, RouterModule.forRoot([]), LucideAngularModule],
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
        AuthService,
        provideHttpClient(),
        { provide: Router, useValue: mockRouter },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    scrollContainer = document.createElement('div');
    scrollContainer.id = 'scrollContainer';
    fixture.nativeElement.appendChild(scrollContainer);
    scrollContainer.scrollTo = jest.fn();
    store = TestBed.inject(MockStore);

    component['userRole'].set(UserRole.Admin);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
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

  it('should initialize with admin role by default', () => {
    component['userRole'].set(UserRole.Admin);
    expect(component['links']()).toEqual(adminDashboardNavigation);
  });

  it('should provide correct icons', () => {
    expect(component['icons']).toMatchObject({
      Bell: expect.anything(),
      CircleUserRound: expect.anything(),
      LogOut: expect.anything(),
      Search: expect.anything(),
      ChevronLeft: expect.anything(),
      ChevronDown: expect.anything(),
      Menu: expect.anything(),
      CircleHelp: expect.anything(),
    });
  });

  it('should render correct number of navigation items', () => {
    const navItems = fixture.debugElement.queryAll(By.css('ul > li'));

    if (component['userRole']() === UserRole.Admin)
      expect(navItems.length).toBe(adminDashboardNavigation.length);
    else expect(navItems.length).toBe(providerDashboardNavigation.length);
  });

  it('should render icons', () => {
    const icons = fixture.nativeElement.querySelectorAll('lucide-icon');
    expect(icons.length).toBeGreaterThan(0);
  });

  describe('Router Events Subscription', () => {
    it('should not scroll on other router events', () => {
      const scrollContainer = fixture.nativeElement.querySelector('#scrollContainer');
      routerEventsSubject.next({});
      fixture.detectChanges();
      expect(scrollContainer.scrollTo).not.toHaveBeenCalled();
    });

    it('should handle missing scroll container gracefully', () => {
      const scrollContainer = fixture.nativeElement.querySelector('#scrollContainer');
      fixture.nativeElement.removeChild(scrollContainer);
      expect(() => {
        routerEventsSubject.next(new NavigationEnd(1, '/test', '/test'));
        fixture.detectChanges();
      }).not.toThrow();
    });
  });

  describe('Navigation Links', () => {
    it('should return patient help navigation links when currentUrl is help and role is Patient', () => {
      component['userRole'].set(UserRole.Patient);
      component['currentUrl'].set(['', 'help']);
      fixture.detectChanges();
      expect(component['links']()).toEqual(patientHelpSupportNavigation);
    });

    it('should return provider help navigation links when currentUrl is help and role is Provider', () => {
      component['userRole'].set(UserRole.Provider);
      component['currentUrl'].set(['', 'help']);
      fixture.detectChanges();
      expect(component['links']()).toEqual(providerHelpSupportNavigation);
    });
  });

  describe('Support Navigation', () => {
    it('should navigate to support page when handleSupportNaviagte is called', () => {
      component['handleSupportNaviagte']();
      expect(mockRouter.navigate).toHaveBeenCalledWith([endpoints.pages.support]);
    });
  });
});

describe('DashboardComponent as Provider', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let authService: AuthService;
  let router: Router;

  beforeEach(async () => {
    const mockUserService = {
      getUserInfo: jest.fn(() =>
        of({
          data: {
            firstName: 'Jane',
            lastName: 'Smith',
            email: 'jane.smith@example.com',
          },
        }),
      ),
    };

    await TestBed.configureTestingModule({
      imports: [DashboardComponent, RouterModule.forRoot([]), LucideAngularModule],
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
        AuthService,
        { provide: UserService, useValue: mockUserService },
        provideHttpClient(),
        {
          provide: Router,
          useValue: {
            events: of(new NavigationEnd(1, '/provider', '/provider')),
            url: '/provider',
            navigate: jest.fn().mockResolvedValue(true),
            routerState: {
              snapshot: {
                root: {},
              },
            },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    authService = TestBed.inject(AuthService);
    router = TestBed.inject(Router);

    component['userRole'].set(UserRole.Provider);
    fixture.detectChanges();
  });

  it('should return provider links when role is provider', () => {
    const actualLinks = component['links']();
    expect(actualLinks).not.toEqual(adminDashboardNavigation);
    expect(actualLinks).toEqual(
      expect.arrayContaining(
        providerDashboardNavigation.map((item) => ({
          label: item.label,
          route: item.route,
          icon: expect.anything(),
        })),
      ),
    );
  });

  it('should render navigation links for provider role', () => {
    const navLinks = fixture.debugElement.queryAll(By.css('ul > li'));
    expect(navLinks.length).toBe(providerDashboardNavigation.length);
  });

  describe('Logout functionality', () => {
    beforeEach(() => {
      jest.spyOn(authService, 'logout').mockReturnValue(of({ message: 'Logged out successfully' }));
      jest.spyOn(router, 'navigate').mockImplementation(() => Promise.resolve(true));
    });

    it('should call authService.logout()', () => {
      component['handleLogout']();
      expect(authService.logout).toHaveBeenCalled();
    });

    it('should navigate to login page', () => {
      component['handleLogout']();
      expect(router.navigate).toHaveBeenCalledWith(['/login']);
    });
  });
});
