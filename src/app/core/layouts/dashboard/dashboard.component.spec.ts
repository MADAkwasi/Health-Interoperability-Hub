import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';
import { RouterModule } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { adminDashboardNavigation, providerDashboardNavigation } from '@shared/constants/dashboard';
import { signal } from '@angular/core';
import { By } from '@angular/platform-browser';
import { UserRole } from '@shared/models/userRoles';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent, RouterModule.forRoot([]), LucideAngularModule],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    component['userRole'].set(UserRole.Admin);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with admin role by default', () => {
    component['userRole'].set(UserRole.Admin);
    expect(component['links']()).toEqual(adminDashboardNavigation);
  });

  it('should provide correct icons', () => {
    expect(component['icons']).toEqual({
      Bell: expect.anything(),
      CircleUserRound: expect.anything(),
      LogOut: expect.anything(),
    });
  });

  it('should return admin links when role is admin', () => {
    component['userRole'].set(UserRole.Admin);
    expect(component['links']()).toEqual(adminDashboardNavigation);
  });

  it('should render correct number of navigation items', () => {
    const navItems = fixture.debugElement.queryAll(By.css('ul > li'));
    expect(navItems.length).toBe(adminDashboardNavigation.length);
  });

  it('should render icons', () => {
    const icons = fixture.nativeElement.querySelectorAll('lucide-icon');
    expect(icons.length).toBeGreaterThan(0);
  });
});

describe('when testing provider role', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterModule.forRoot([]), LucideAngularModule],
      providers: [
        {
          provide: DashboardComponent,
          useFactory: () => {
            const comp = new DashboardComponent();
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (comp as any).userRole = signal(UserRole.Provider);
            return comp;
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    component['userRole'].set(UserRole.Provider);
    fixture.detectChanges();
  });

  it('should return provider links when role is provider', () => {
    component['userRole'].set(UserRole.Provider);
    expect(component['userRole']()).toBe(UserRole.Provider);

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
    component['userRole'].set(UserRole.Provider);
    const navLinks = fixture.debugElement.queryAll(By.css('ul > li'));
    expect(navLinks.length).toBe(providerDashboardNavigation.length);
  });
});
