import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { ProfileSettingsComponent } from './profile-settings.component';
import { InputComponent } from '@shared/components/input/input.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { LucideAngularModule } from 'lucide-angular';
import { providerInfo } from '@shared/constants/userProfile';
import { By } from '@angular/platform-browser';

describe('ProfileSettingsComponent', () => {
  let component: ProfileSettingsComponent;
  let fixture: ComponentFixture<ProfileSettingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        LucideAngularModule,
        ProfileSettingsComponent,
        InputComponent,
        ButtonComponent,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ProfileSettingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with userInfo values', () => {
    expect(component['profileForm'].getRawValue()).toEqual({
      fullName: providerInfo.fullName,
      title: providerInfo.title,
      email: providerInfo.email,
      department: providerInfo.department,
      licenseNumber: providerInfo.licenseNumber,
      phoneNumber: providerInfo.phoneNumber,
      professionalBio: providerInfo.professionalBio,
    });
  });

  it('should have disabled email, department and licenseNumber fields', () => {
    expect(component['profileFormControls'].email.disabled).toBe(true);
    expect(component['profileFormControls'].department.disabled).toBe(true);
    expect(component['profileFormControls'].licenseNumber.disabled).toBe(true);
  });

  describe('Form Validation', () => {
    it('should require fullName', () => {
      const control = component['profileFormControls'].fullName;
      control.setValue('');
      expect(control.hasError('required')).toBe(true);
    });

    it('should validate fullName min length', () => {
      const control = component['profileFormControls'].fullName;
      control.setValue('ab');
      expect(control.hasError('minlength')).toBe(true);
      control.setValue('abc');
      expect(control.hasError('minlength')).toBe(false);
    });

    it('should require title', () => {
      const control = component['profileFormControls'].title;
      control.setValue('');
      expect(control.hasError('required')).toBe(true);
    });

    it('should validate title min length', () => {
      const control = component['profileFormControls'].title;
      control.setValue('ab');
      expect(control.hasError('minlength')).toBe(true);
      control.setValue('abc');
      expect(control.hasError('minlength')).toBe(false);
    });

    it('should require phoneNumber', () => {
      const control = component['profileFormControls'].phoneNumber;
      control.setValue('');
      expect(control.hasError('required')).toBe(true);
    });

    it('should validate phoneNumber pattern', () => {
      const control = component['profileFormControls'].phoneNumber;
      control.setValue('invalid');
      expect(control.hasError('pattern')).toBe(true);
      control.setValue('+1234567890');
      expect(control.hasError('pattern')).toBe(false);
    });

    it('should require professionalBio', () => {
      const control = component['profileFormControls'].professionalBio;
      control.setValue('');
      expect(control.hasError('required')).toBe(true);
    });

    it('should validate professionalBio min length', () => {
      const control = component['profileFormControls'].professionalBio;
      control.setValue('too short');
      expect(control.hasError('minlength')).toBe(true);
      control.setValue('this is a valid bio that is long enough');
      expect(control.hasError('minlength')).toBe(false);
    });
  });

  describe('handleCancel', () => {
    it('should reset form to initial values', () => {
      component['profileFormControls'].fullName.setValue('New Name');
      component['profileFormControls'].title.setValue('New Title');
      component['profileFormControls'].phoneNumber.setValue('+9876543210');
      component['profileFormControls'].professionalBio.setValue('New bio');

      component['handleCancel']();

      expect(component['profileForm'].getRawValue()).toEqual({
        fullName: providerInfo.fullName,
        title: providerInfo.title,
        email: providerInfo.email,
        department: providerInfo.department,
        licenseNumber: providerInfo.licenseNumber,
        phoneNumber: providerInfo.phoneNumber,
        professionalBio: providerInfo.professionalBio,
      });
      expect(component['profileForm'].pristine).toBe(true);
    });
  });

  it('should render all form fields', () => {
    const formFields = fixture.debugElement.queryAll(By.css('app-input'));
    const textAreas = fixture.debugElement.queryAll(By.css('textarea'));
    expect(formFields.length).toBe(6);
    expect(textAreas.length).toBe(1);
  });
});
