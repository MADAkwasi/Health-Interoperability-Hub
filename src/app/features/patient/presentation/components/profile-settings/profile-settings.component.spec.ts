import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { ProfileSettingsComponent } from './profile-settings.component';
import { InputComponent } from '@shared/components/input/input.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { LucideAngularModule } from 'lucide-angular';
import { patientInfo } from '@shared/constants/userProfile';
import { By } from '@angular/platform-browser';
import { formatDate } from '@shared/utils/helpers/dates';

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
      firstName: patientInfo.firstName,
      lastName: patientInfo.lastName,
      dateOfBirth: formatDate(patientInfo.dateOfBirth),
      gender: patientInfo.gender,
      emailAddress: patientInfo.emailAddress,
      phoneNumber: patientInfo.phoneNumber,
      homeAddress: patientInfo.homeAddress,
    });
  });

  it('should have disabled email field', () => {
    expect(component['profileFormControls'].emailAddress.disabled).toBe(true);
  });

  describe('Form Validation', () => {
    it('should require firstName', () => {
      const control = component['profileFormControls'].firstName;
      control.setValue('');
      expect(control.hasError('required')).toBe(true);
    });

    it('should validate firstName min length', () => {
      const control = component['profileFormControls'].firstName;
      control.setValue('ab');
      expect(control.hasError('minlength')).toBe(true);
      control.setValue('abc');
      expect(control.hasError('minlength')).toBe(false);
    });

    it('should require lastName', () => {
      const control = component['profileFormControls'].lastName;
      control.setValue('');
      expect(control.hasError('required')).toBe(true);
    });

    it('should validate lastName min length', () => {
      const control = component['profileFormControls'].lastName;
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

    it('should require homeAddress', () => {
      const control = component['profileFormControls'].homeAddress;
      control.setValue('');
      expect(control.hasError('required')).toBe(true);
    });

    it('should validate homeAddress min length', () => {
      const control = component['profileFormControls'].homeAddress;
      control.setValue('to');
      expect(control.hasError('minlength')).toBe(true);
      control.setValue('this is a valid bio that is long enough');
      expect(control.hasError('minlength')).toBe(false);
    });
  });

  describe('handleCancel', () => {
    it('should reset form to initial values', () => {
      component['profileFormControls'].firstName.setValue('New Name');
      component['profileFormControls'].lastName.setValue('New Title');
      component['profileFormControls'].dateOfBirth.setValue('12/12/12');
      component['profileFormControls'].gender.setValue('Male');
      component['profileFormControls'].phoneNumber.setValue('+9876543210');
      component['profileFormControls'].homeAddress.setValue('Blk 23');

      component['handleCancel']();

      expect(component['profileForm'].getRawValue()).toEqual({
        firstName: patientInfo.firstName,
        lastName: patientInfo.lastName,
        dateOfBirth: formatDate(patientInfo.dateOfBirth),
        gender: patientInfo.gender,
        emailAddress: patientInfo.emailAddress,
        phoneNumber: patientInfo.phoneNumber,
        homeAddress: patientInfo.homeAddress,
      });
      expect(component['profileForm'].pristine).toBe(true);
    });
  });

  it('should render all form fields', () => {
    const formFields = fixture.debugElement.queryAll(By.css('app-input'));
    const datePicker = fixture.debugElement.queryAll(By.css('app-date-picker'));
    expect(formFields.length).toBe(6);
    expect(datePicker.length).toBe(1);
  });
});
