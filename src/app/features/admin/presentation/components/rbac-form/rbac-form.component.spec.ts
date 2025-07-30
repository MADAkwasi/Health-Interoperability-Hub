/* eslint-disable @typescript-eslint/no-explicit-any */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { RBACFormComponent } from './rbac-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { SlideToggleComponent } from '@shared/components/slide-toggle/slide-toggle.component';
import { ButtonComponent, InputComponent } from '@shared/components';
import { SettingsHeadingComponent } from '@shared/components/settings-heading/settings-heading.component';
import { AdminService } from '@core/services/admin/admin.service';
import { ToastService } from '@core/services/toast/toast.service';
import { of } from 'rxjs';
import { delay } from 'rxjs/operators';

describe('RBACFormComponent', () => {
  let component: RBACFormComponent;
  let fixture: ComponentFixture<RBACFormComponent>;
  let adminService: jest.Mocked<AdminService>;
  let toastService: jest.Mocked<ToastService>;

  const mockPolicies = {
    data: {
      passwordExpiryDays: 90,
      lockoutThreshold: 5,
      accountLockoutEnabled: false,
    },
  };

  beforeEach(async () => {
    adminService = {
      getAuthenticationPolicies: jest.fn().mockReturnValue(of(mockPolicies).pipe(delay(100))),
      updateAuthenticationPolicies: jest.fn().mockReturnValue(
        of({
          passwordExpiryDays: 30,
          lockoutThreshold: 3,
          accountLockoutEnabled: true,
        }).pipe(delay(100)),
      ),
    } as any;

    toastService = {
      show: jest.fn(),
    } as any;

    await TestBed.configureTestingModule({
      imports: [
        RBACFormComponent,
        ReactiveFormsModule,
        SlideToggleComponent,
        ButtonComponent,
        InputComponent,
        SettingsHeadingComponent,
      ],
      providers: [
        { provide: AdminService, useValue: adminService },
        { provide: ToastService, useValue: toastService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(RBACFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Form Initialization', () => {
    it('should initialize form with default values', fakeAsync(() => {
      tick(100);
      fixture.detectChanges();

      expect(component['rbacForm'].value).toEqual({
        passwordExpiry: null,
        lockoutThreshold: null,
        enableAfterFailedAttempts: false,
      });
    }));

    it('should have validators for numeric fields', () => {
      const passwordExpiry = component['rbacForm'].get('passwordExpiry');
      const lockoutThreshold = component['rbacForm'].get('lockoutThreshold');

      expect(passwordExpiry?.validator).toBeTruthy();
      expect(lockoutThreshold?.validator).toBeTruthy();

      passwordExpiry?.setValue('abc');
      expect(passwordExpiry?.errors?.['pattern']).toBeTruthy();

      lockoutThreshold?.setValue('xyz');
      expect(lockoutThreshold?.errors?.['pattern']).toBeTruthy();

      passwordExpiry?.setValue('123');
      expect(passwordExpiry?.valid).toBeTruthy();

      lockoutThreshold?.setValue('456');
      expect(lockoutThreshold?.valid).toBeTruthy();
    });
  });

  describe('Form Validation', () => {
    it('should mark form as invalid with non-numeric values', () => {
      component['rbacForm'].patchValue({
        passwordExpiry: 'abc',
        lockoutThreshold: 'xyz',
      });

      expect(component['rbacForm'].invalid).toBeTruthy();
      expect(component['rbacForm'].get('passwordExpiry')?.invalid).toBeTruthy();
      expect(component['rbacForm'].get('lockoutThreshold')?.invalid).toBeTruthy();
    });

    it('should accept valid numeric values', () => {
      component['rbacForm'].patchValue({
        passwordExpiry: 30,
        lockoutThreshold: 3,
      });

      expect(component['rbacForm'].valid).toBeTruthy();
    });
  });

  describe('Reset Functionality', () => {
    it('should reset form to default values', fakeAsync(() => {
      tick(100);
      fixture.detectChanges();

      component['rbacForm'].patchValue({
        passwordExpiry: 30,
        lockoutThreshold: 3,
        enableAfterFailedAttempts: true,
      });

      component['handleReset']();

      expect(component['rbacForm'].value).toEqual({
        passwordExpiry: null,
        lockoutThreshold: null,
        enableAfterFailedAttempts: false,
      });
    }));

    it('should mark form as pristine after reset', fakeAsync(() => {
      tick(100);
      fixture.detectChanges();

      component['rbacForm'].markAsDirty();
      component['handleReset']();
      expect(component['rbacForm'].pristine).toBeTruthy();
    }));
  });
});
