import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeIdentificationFormComponent } from './de-identification-form.component';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SlideToggleComponent } from '@shared/components/slide-toggle/slide-toggle.component';
import { ButtonComponent } from '@shared/components';

describe('DeIdentificationFormComponent', () => {
  let component: DeIdentificationFormComponent;
  let fixture: ComponentFixture<DeIdentificationFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        SlideToggleComponent,
        ButtonComponent,
        DeIdentificationFormComponent,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DeIdentificationFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Form Initialization', () => {
    it('should initialize form with all controls set to false', () => {
      const expectedValue = {
        patientNamesRemove: false,
        patientNamesReplace: false,
        birthDatesShowYear: false,
        birthDatesMask: false,
        deathDatesShowYear: false,
        deathDatesMask: false,
        ageChangeToRange: false,
        demographicsDeathDatesShowYear: false,
        demographicsDeathDatesMask: false,
        diagnosesGroup: false,
        geographicDataGeneralize: false,
        policyNumberRemove: false,
        providerRemove: false,
        broaderCategory: false,
      };

      expect(component['deidForm'].value).toEqual(expectedValue);
    });

    it('should have all controls as FormControl instances', () => {
      Object.keys(component['deidForm'].controls).forEach((controlName) => {
        expect(component['deidForm'].get(controlName)).toBeInstanceOf(FormControl);
      });
    });
  });

  describe('getControl()', () => {
    it('should return the correct FormControl instance', () => {
      const control = component['getControl']('patientNamesRemove');
      expect(control).toBeInstanceOf(FormControl);
      expect(control.value).toBe(false);
    });

    it('should allow modifying the control value', () => {
      const control = component['getControl']('patientNamesRemove');
      control.setValue(true);
      expect(component['deidForm'].value.patientNamesRemove).toBe(true);
    });
  });

  describe('handleReset()', () => {
    it('should reset all form controls to false', () => {
      component['deidForm'].patchValue({
        patientNamesRemove: true,
        birthDatesShowYear: true,
        policyNumberRemove: true,
      });

      component['handleReset']();

      Object.values(component['deidForm'].value).forEach((value) => {
        expect(value).toBe(null);
      });
    });

    it('should mark form as pristine after reset', () => {
      component['deidForm'].markAsDirty();
      component['handleReset']();
      expect(component['deidForm'].pristine).toBeTruthy();
    });
  });
});
