import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { DeIdentificationFormComponent } from './de-identification-form.component';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SlideToggleComponent } from '@shared/components/slide-toggle/slide-toggle.component';
import { ButtonComponent, LoaderComponent } from '@shared/components';
import { AdminService } from '@core/services/admin/admin.service';
import { ToastService } from '@core/services/toast/toast.service';
import { delay, of, throwError } from 'rxjs';
import { DeidentificationConfig } from '@shared/models/de-identification';

describe('DeIdentificationFormComponent', () => {
  let component: DeIdentificationFormComponent;
  let fixture: ComponentFixture<DeIdentificationFormComponent>;
  let adminService: jest.Mocked<AdminService>;
  let toastService: jest.Mocked<ToastService>;

  const mockConfig: DeidentificationConfig = {
    patientNames: {
      removeCompletely: false,
      replaceWithGenericIdentifiers: false,
    },
    datesOfBirth: {
      maskCompletely: false,
      showOnlyYear: false,
    },
    deathDates: {
      maskCompletely: false,
      showOnlyYear: false,
    },
    age: {
      changeToRange: false,
    },
    diagnoses: {
      groupIntoBroaderCategories: false,
    },
    geographicData: {
      generalizeToLargerRegions: false,
    },
    insurance: {
      removeCompletely: false,
    },
    provider: {
      removeCompletely: false,
    },
  };

  beforeEach(async () => {
    const adminServiceMock = {
      getDeIdentificationSettings: jest
        .fn()
        .mockReturnValue(of({ deidentificationConfig: mockConfig })),
      updateDeIdentificationSettings: jest.fn().mockReturnValue(of({}).pipe(delay(100))),
    };
    const toastServiceMock = {
      show: jest.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        SlideToggleComponent,
        ButtonComponent,
        LoaderComponent,
        DeIdentificationFormComponent,
      ],
      providers: [
        { provide: AdminService, useValue: adminServiceMock },
        { provide: ToastService, useValue: toastServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DeIdentificationFormComponent);
    component = fixture.componentInstance;
    adminService = TestBed.inject(AdminService) as jest.Mocked<AdminService>;
    toastService = TestBed.inject(ToastService) as jest.Mocked<ToastService>;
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
        diagnosesGroup: false,
        geographicDataGeneralize: false,
        policyNumberRemove: false,
        providerRemove: false,
      };

      expect(component['deidForm'].value).toEqual(expectedValue);
    });

    it('should have all controls as FormControl instances', () => {
      Object.keys(component['deidForm'].controls).forEach((controlName) => {
        expect(component['deidForm'].get(controlName)).toBeInstanceOf(FormControl);
      });
    });

    it('should load settings on init', () => {
      expect(adminService.getDeIdentificationSettings).toHaveBeenCalled();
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
    it('should reset all form controls to null', () => {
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

  describe('Mutual Exclusivity', () => {
    it('should make birthDatesShowYear false when birthDatesMask is true', () => {
      const maskControl = component['getControl']('birthDatesMask');
      const showControl = component['getControl']('birthDatesShowYear');

      showControl.setValue(true);
      maskControl.setValue(true);

      expect(showControl.value).toBe(false);
    });

    it('should make birthDatesMask false when birthDatesShowYear is true', () => {
      const maskControl = component['getControl']('birthDatesMask');
      const showControl = component['getControl']('birthDatesShowYear');

      maskControl.setValue(true);
      showControl.setValue(true);

      expect(maskControl.value).toBe(false);
    });

    it('should make deathDatesShowYear false when deathDatesMask is true', () => {
      const maskControl = component['getControl']('deathDatesMask');
      const showControl = component['getControl']('deathDatesShowYear');

      showControl.setValue(true);
      maskControl.setValue(true);

      expect(showControl.value).toBe(false);
    });

    it('should make deathDatesMask false when deathDatesShowYear is true', () => {
      const maskControl = component['getControl']('deathDatesMask');
      const showControl = component['getControl']('deathDatesShowYear');

      maskControl.setValue(true);
      showControl.setValue(true);

      expect(maskControl.value).toBe(false);
    });
  });

  describe('onSubmit()', () => {
    it('should not submit if form is invalid', () => {
      component['deidForm'].setErrors({ invalid: true });
      component['onSubmit']();
      expect(adminService.updateDeIdentificationSettings).not.toHaveBeenCalled();
    });

    it('should not submit if form is pristine', () => {
      component['deidForm'].markAsPristine();
      component['onSubmit']();
      expect(adminService.updateDeIdentificationSettings).not.toHaveBeenCalled();
    });

    it('should submit valid form data with all fields true', fakeAsync(() => {
      component['deidForm'].patchValue({
        patientNamesRemove: true,
        patientNamesReplace: true,
        birthDatesShowYear: true,
        birthDatesMask: false,
        deathDatesShowYear: true,
        deathDatesMask: false,
        ageChangeToRange: true,
        diagnosesGroup: true,
        geographicDataGeneralize: true,
        policyNumberRemove: true,
        providerRemove: true,
      });
      component['deidForm'].markAsDirty();

      component['onSubmit']();
      expect(adminService.updateDeIdentificationSettings).toHaveBeenCalledWith({
        deidentificationConfig: {
          patientNames: {
            removeCompletely: true,
            replaceWithGenericIdentifiers: true,
          },
          datesOfBirth: {
            maskCompletely: false,
            showOnlyYear: true,
          },
          deathDates: {
            maskCompletely: false,
            showOnlyYear: true,
          },
          age: {
            changeToRange: true,
          },
          diagnoses: {
            groupIntoBroaderCategories: true,
          },
          geographicData: {
            generalizeToLargerRegions: true,
          },
          insurance: {
            removeCompletely: true,
          },
          provider: {
            removeCompletely: true,
          },
        },
      });
      expect(component['isPosting']()).toBe(true);

      tick(100);
      expect(component['isPosting']()).toBe(false);
      expect(toastService.show).toHaveBeenCalledWith(
        expect.any(String),
        expect.any(String),
        expect.any(String),
      );
      expect(component['deidForm'].pristine).toBeTruthy();
    }));

    it('should submit valid form data with null values', fakeAsync(() => {
      component['deidForm'].reset();
      component['deidForm'].patchValue({
        patientNamesRemove: null,
        birthDatesShowYear: null,
      });
      component['deidForm'].markAsDirty();

      component['onSubmit']();
      expect(adminService.updateDeIdentificationSettings).toHaveBeenCalledWith({
        deidentificationConfig: {
          patientNames: {
            removeCompletely: false,
            replaceWithGenericIdentifiers: false,
          },
          datesOfBirth: {
            maskCompletely: false,
            showOnlyYear: false,
          },
          deathDates: {
            maskCompletely: false,
            showOnlyYear: false,
          },
          age: {
            changeToRange: false,
          },
          diagnoses: {
            groupIntoBroaderCategories: false,
          },
          geographicData: {
            generalizeToLargerRegions: false,
          },
          insurance: {
            removeCompletely: false,
          },
          provider: {
            removeCompletely: false,
          },
        },
      });
      expect(component['isPosting']()).toBe(true);

      tick(100);
      expect(component['isPosting']()).toBe(false);
      expect(toastService.show).toHaveBeenCalledWith(
        expect.any(String),
        expect.any(String),
        expect.any(String),
      );
      expect(component['deidForm'].pristine).toBeTruthy();
    }));

    it('should handle submission error', () => {
      adminService.updateDeIdentificationSettings.mockReturnValue(
        throwError(() => new Error('Error')),
      );
      component['deidForm'].patchValue({ patientNamesRemove: true });
      component['deidForm'].markAsDirty();
      component['onSubmit']();

      expect(toastService.show).toHaveBeenCalled();
    });
  });
});
