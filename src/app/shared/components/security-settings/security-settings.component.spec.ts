/* eslint-disable @typescript-eslint/no-explicit-any */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SecuritySettingsComponent } from './security-settings.component';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { SettingsHeadingComponent } from '../settings-heading/settings-heading.component';
import { InputComponent } from '../input/input.component';
import { ButtonComponent } from '../button/button.component';
import { SlideToggleComponent } from '../slide-toggle/slide-toggle.component';

describe('SecuritySettingsComponent', () => {
  let component: SecuritySettingsComponent;
  let fixture: ComponentFixture<SecuritySettingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        LucideAngularModule,
        SecuritySettingsComponent,
        SettingsHeadingComponent,
        InputComponent,
        ButtonComponent,
        SlideToggleComponent,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SecuritySettingsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('userRole', 'provider');

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Form Initialization', () => {
    it('should initialize passwordForm with required validators', () => {
      const currentPasswordErrors = component['passwordForm'].controls.currentPassword.validator?.(
        new FormControl(''),
      );
      expect(currentPasswordErrors).toEqual({ required: true });

      const newPasswordErrors = component['passwordForm'].controls.newPassword.validator?.(
        new FormControl(''),
      );
      expect(newPasswordErrors).toEqual({ required: true });

      const confirmPasswordErrors = component['passwordForm'].controls.confirmPassword.validator?.(
        new FormControl(''),
      );
      expect(confirmPasswordErrors).toEqual({ required: true });

      component['passwordForm'].setValue({
        currentPassword: 'pass1',
        newPassword: 'pass2',
        confirmPassword: 'pass3',
      });
      expect(component['passwordForm'].errors).toEqual({ passwordsMismatch: true });

      component['passwordForm'].setValue({
        currentPassword: 'pass1',
        newPassword: 'pass2',
        confirmPassword: 'pass2',
      });
      expect(component['passwordForm'].errors).toBeNull();
    });

    it('should initialize mfaForm with proper controls', () => {
      const enableMFAErrors = component['mfaForm'].controls.enableMFA.validator?.(
        new FormControl(false),
      );
      expect(enableMFAErrors).toEqual({ required: true });

      expect(component['mfaForm'].controls.smsAuth.disabled).toBe(true);
      expect(component['mfaForm'].controls.emailAuth.disabled).toBe(true);

      component['mfaForm'].setValue({
        enableMFA: true,
        smsAuth: false,
        emailAuth: false,
      });
      expect(component['mfaForm'].errors).toEqual({ noAuthMethodSelected: true });

      component['mfaForm'].setValue({
        enableMFA: true,
        smsAuth: true,
        emailAuth: false,
      });
      expect(component['mfaForm'].errors).toBeNull();
    });

    it('should convert form controls to arrays correctly', () => {
      const passwordControls = component['passwordForm'].controls;
      const mfaControls = component['mfaForm'].controls;

      const passwordArray = component['passwordFormArray']();
      expect(passwordArray.length).toBe(3);
      expect(passwordArray[0][0]).toBe('currentPassword');
      expect(passwordArray[0][1]).toBe(passwordControls.currentPassword);

      const mfaArray = component['mfaFormArray']();
      expect(mfaArray.length).toBe(3);
      expect(mfaArray[0][0]).toBe('enableMFA');
      expect(mfaArray[0][1]).toBe(mfaControls.enableMFA);
    });
  });

  describe('Password Form', () => {
    it('should toggle password visibility', () => {
      const initialVisibility = component['isPasswordVisible']();
      component['handlePasswordVisibility'](0);
      expect(component['isPasswordVisible']()[0]).toBe(!initialVisibility[0]);
    });

    it('should validate password match', () => {
      component['passwordForm'].setValue({
        currentPassword: 'oldPass123!!!!!!',
        newPassword: 'newPass123!!!!!!!',
        confirmPassword: 'newPass123!!!!!!!',
      });
      expect(component['passwordForm'].valid).toBeTruthy();

      component['passwordForm'].setValue({
        currentPassword: 'oldPass123!!!!!!!!',
        newPassword: 'newPass123!!!!!!!!',
        confirmPassword: 'differentPass123!!!!!',
      });
      expect(component['passwordForm'].valid).toBeFalsy();
    });

    it('should handle password form with empty values', () => {
      component['passwordForm'].setValue({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
      expect(component['passwordForm'].valid).toBeFalsy();
      expect(component['passwordForm'].errors).toEqual(null);
    });

    it('should handle password visibility toggle for invalid index', () => {
      const initialVisibility = component['isPasswordVisible']();
      component['handlePasswordVisibility'](5);
      expect(component['isPasswordVisible']()).toEqual(initialVisibility);
    });
  });

  describe('MFA Form', () => {
    it('should enable/disable MFA methods when enableMFA changes', () => {
      const enableMFAControl = component['mfaForm'].get('enableMFA');
      const smsControl = component['mfaForm'].get('smsAuth');
      const emailControl = component['mfaForm'].get('emailAuth');

      enableMFAControl?.setValue(true);
      expect(smsControl?.enabled).toBeTruthy();
      expect(emailControl?.enabled).toBeTruthy();

      enableMFAControl?.setValue(false);
      expect(smsControl?.disabled).toBeTruthy();
      expect(emailControl?.disabled).toBeTruthy();
    });

    it('should enforce single MFA method selection', () => {
      component['mfaForm'].get('enableMFA')?.setValue(true);
      const smsControl = component['mfaForm'].get('smsAuth');
      const emailControl = component['mfaForm'].get('emailAuth');

      smsControl?.setValue(true);
      expect(emailControl?.value).toBe(false);

      emailControl?.setValue(true);
      expect(smsControl?.value).toBe(false);
    });

    it('should reset MFA form on cancel', () => {
      component['mfaForm'].get('enableMFA')?.setValue(true);
      component['mfaForm'].get('smsAuth')?.setValue(true);
      component['handleCancel']();

      expect(component['mfaForm'].get('enableMFA')?.value).toBe(null);
      expect(component['mfaForm'].get('smsAuth')?.value).toBe(null);
      expect(component['mfaForm'].get('emailAuth')?.value).toBe(null);
    });

    it('should handle MFA toggle for invalid index', () => {
      const initialEnabled = component['isEnabled']();
      component['handleToggleMFA'](5);
      expect(component['isEnabled']()).toEqual(initialEnabled);
    });

    it('should handle cancel with custom reset values', () => {
      component['mfaForm'].get('enableMFA')?.setValue(true);
      component['mfaForm'].get('smsAuth')?.setValue(true);

      component['handleCancel']();

      expect(component['mfaForm'].get('enableMFA')?.value).toBe(null);
      expect(component['mfaForm'].get('smsAuth')?.disabled).toBe(true);
    });
  });

  describe('Utility Methods', () => {
    it('should format camelCase strings', () => {
      expect(component['formatCamelCase']('testString')).toBe('Test String');
      expect(component['formatCamelCase']('anotherTest')).toBe('Another Test');
    });

    it('should toggle MFA method enabled state', () => {
      const initialEnabled = component['isEnabled']();
      component['handleToggleMFA'](0);
      expect(component['isEnabled']()[0]).toBe(!initialEnabled[0]);
    });

    it('should handle valueChanges when controls are null', () => {
      jest.spyOn(component['mfaForm'], 'get').mockReturnValue(null);

      component.ngOnInit();
      component['handleMethodSelectLimit']('smsAuth');
    });

    it('should handle MFA form with both methods selected', () => {
      component['mfaForm'].get('enableMFA')?.setValue(true);
      component['mfaForm'].get('smsAuth')?.setValue(true);
      component['mfaForm'].get('emailAuth')?.setValue(true);

      expect(component['mfaForm'].valid).toBeTruthy();
    });
  });

  describe('Form Arrays', () => {
    it('should create passwordFormArray with form controls', () => {
      expect(component['passwordFormArray']().length).toBe(3);
      expect(component['passwordFormArray']()[0][0]).toBe('currentPassword');
    });

    it('should create mfaFormArray with form controls', () => {
      expect(component['mfaFormArray']().length).toBe(3);
      expect(component['mfaFormArray']()[0][0]).toBe('enableMFA');
    });
  });

  describe('Additional Tests for Branch Coverage', () => {
    it('should handle empty string in formatCamelCase', () => {
      expect(component['formatCamelCase']('')).toBe('');
    });

    it('should handle single word in formatCamelCase', () => {
      expect(component['formatCamelCase']('test')).toBe('Test');
    });

    it('should handle password visibility toggle with null isPasswordVisible', () => {
      component['isPasswordVisible'].set([null, null, null] as any);
      component['handlePasswordVisibility'](0);
      expect(component['isPasswordVisible']()[0]).toBeTruthy();
    });

    it('should handle MFA toggle with null isEnabled', () => {
      component['isEnabled'].set([null, null, null] as any);
      component['handleToggleMFA'](0);
      expect(component['isEnabled']()[0]).toBeTruthy();
    });

    it('should handle MFA form when enableMFA is null', () => {
      component['mfaForm'].get('enableMFA')?.setValue(null);
      expect(component['mfaForm'].valid).toBeFalsy();
    });

    it('should handle password form with only currentPassword filled', () => {
      component['passwordForm'].setValue({
        currentPassword: 'test123',
        newPassword: '',
        confirmPassword: '',
      });
      expect(component['passwordForm'].valid).toBeFalsy();
    });

    it('should handle password form with only newPassword filled', () => {
      component['passwordForm'].setValue({
        currentPassword: '',
        newPassword: 'test123',
        confirmPassword: '',
      });
      expect(component['passwordForm'].valid).toBeFalsy();
    });

    it('should handle password form with only confirmPassword filled', () => {
      component['passwordForm'].setValue({
        currentPassword: '',
        newPassword: '',
        confirmPassword: 'test123',
      });
      expect(component['passwordForm'].valid).toBeFalsy();
    });

    it('should handle MFA form when both methods are enabled', () => {
      component['mfaForm'].get('enableMFA')?.setValue(true);
      component['mfaForm'].get('smsAuth')?.setValue(true);
      component['mfaForm'].get('emailAuth')?.setValue(true);

      expect(component['mfaForm'].valid).toBeTruthy();
    });

    it('should handle ngOnInit with null form controls', () => {
      jest.spyOn(component['mfaForm'], 'get').mockReturnValue(null);

      component.ngOnInit();
    });
  });

  describe('Form State Changes', () => {
    it('should update MFA form validity when controls change', () => {
      component['mfaForm'].get('enableMFA')?.setValue(true);
      expect(component['mfaForm'].valid).toBeFalsy();

      component['mfaForm'].get('smsAuth')?.setValue(true);
      component['mfaForm'].updateValueAndValidity();
      expect(component['mfaForm'].valid).toBeTruthy();
    });

    it('should handle password form dirty state', () => {
      expect(component['passwordForm'].pristine).toBeTruthy();

      component['passwordForm'].markAsDirty();
      expect(component['passwordForm'].dirty).toBeTruthy();
    });

    it('should handle MFA form dirty state', () => {
      expect(component['mfaForm'].pristine).toBeTruthy();

      component['mfaForm'].markAsDirty();
      expect(component['mfaForm'].dirty).toBeTruthy();
    });

    it('should detect actual UI changes as dirty', () => {
      component['mfaForm'].patchValue({ enableMFA: true }, { onlySelf: true, emitEvent: true });
      component['mfaForm'].markAsDirty();

      expect(component['mfaForm'].dirty).toBeTruthy();
    });
  });

  describe('Form Control States', () => {
    it('should disable MFA methods when form is disabled', () => {
      component['mfaForm'].disable();
      expect(component['mfaForm'].get('smsAuth')?.disabled).toBe(true);
      expect(component['mfaForm'].get('emailAuth')?.disabled).toBe(true);
    });

    it('should enable MFA methods when form is enabled', () => {
      component['mfaForm'].enable();
      component['mfaForm'].get('enableMFA')?.setValue(true);
      expect(component['mfaForm'].get('smsAuth')?.enabled).toBe(true);
      expect(component['mfaForm'].get('emailAuth')?.enabled).toBe(true);
    });
  });
});
