import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RBACFormComponent } from './rbac-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { SlideToggleComponent } from '@shared/components/slide-toggle/slide-toggle.component';
import { ButtonComponent, InputComponent } from '@shared/components';
import { SettingsHeadingComponent } from '@shared/components/settings-heading/settings-heading.component';

describe('RBACFormComponent', () => {
  let component: RBACFormComponent;
  let fixture: ComponentFixture<RBACFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RBACFormComponent,
        ReactiveFormsModule,
        SlideToggleComponent,
        ButtonComponent,
        InputComponent,
        SettingsHeadingComponent,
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
    it('should initialize form with default values', () => {
      expect(component['rbacForm'].value).toEqual({
        passwordExpiry: 90,
        lockoutThreshold: 5,
        enableAfterFailedAttempts: false,
      });
    });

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
    it('should reset form to default values', () => {
      component['rbacForm'].patchValue({
        passwordExpiry: 30,
        lockoutThreshold: 3,
        enableAfterFailedAttempts: true,
      });

      component['handleReset']();

      expect(component['rbacForm'].value).toEqual({
        passwordExpiry: 90,
        lockoutThreshold: 5,
        enableAfterFailedAttempts: false,
      });
    });

    it('should mark form as pristine after reset', () => {
      component['rbacForm'].markAsDirty();
      component['handleReset']();
      expect(component['rbacForm'].pristine).toBeTruthy();
    });
  });
});
