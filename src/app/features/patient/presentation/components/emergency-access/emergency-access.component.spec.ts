import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { EmergencyAccessComponent } from './emergency-access.component';
import { EmergencyInformationService } from '@core/services/emmergency-info/emmergency-information.service';
import { ToastService } from '@core/services/toast/toast.service';
import { SlideToggleComponent } from '@shared/components/slide-toggle/slide-toggle.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { InputComponent } from '@shared/components/input/input.component';
import { SelectInputComponent } from '@shared/components/select-input/select-input.component';
import { ThemedLoaderComponent } from '@shared/components/themed-loader/themed-loader.component';
import { LucideAngularModule } from 'lucide-angular';
import { of, throwError } from 'rxjs';
import {
  EmergencyAccess,
  EmergencyAccessSettings,
  EmergencyAccessSettingsResponse,
} from '@shared/models/emmergencyAccess';
import { CheckboxComponent } from '@shared/components';
import { toastNotifications } from '@shared/constants/toast';

jest.mock('@core/services/emmergency-info/emmergency-information.service');
jest.mock('@core/services/toast/toast.service');

describe('EmergencyAccessComponent', () => {
  let component: EmergencyAccessComponent;
  let fixture: ComponentFixture<EmergencyAccessComponent>;
  let emergencyAccessService: jest.Mocked<EmergencyInformationService>;
  let toastService: jest.Mocked<ToastService>;

  const mockEmergencyContact: EmergencyAccess = {
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
    emailAddress: 'john.doe@example.com',
    phoneNumber: '1234567890',
    role: 'Family',
    gender: 'Male',
    homeAddress: '123 Main St',
  };

  const mockEmergencyContactForForm = {
    firstName: 'John',
    lastName: 'Doe',
    emailAddress: 'john.doe@example.com',
    phoneNumber: '1234567890',
    role: 'Family',
    gender: 'Male',
    homeAddress: '123 Main St',
  };

  const mockEmergencySettings: EmergencyAccessSettings = {
    emergencyAccessEnabled: true,
    includeContactInfo: true,
    includeMedicalHistory: false,
    includeMedications: true,
    includeAllergies: false,
  };

  const mockedEmergencySettingsResponse: EmergencyAccessSettingsResponse = {
    success: true,
    message: 'Fetched successfully',
    data: mockEmergencySettings,
    timestamp: new Date().toISOString(),
  };

  beforeEach(async () => {
    emergencyAccessService = {
      getEmergencyAccess: jest.fn().mockReturnValue(
        of({
          success: true,
          message: 'Fetched successfully',
          data: [],
          timestamp: new Date().toISOString(),
        }),
      ),
      getEmergencyAccessSettings: jest.fn().mockReturnValue(of(mockedEmergencySettingsResponse)),
      createEmergencyInfo: jest.fn(),
      updateEmergencyInfo: jest.fn(),
      updateEmergencyAccessSettings: jest.fn(),
    } as unknown as jest.Mocked<EmergencyInformationService>;

    toastService = {
      show: jest.fn(),
    } as unknown as jest.Mocked<ToastService>;

    await TestBed.configureTestingModule({
      imports: [
        EmergencyAccessComponent,
        ReactiveFormsModule,
        SlideToggleComponent,
        CheckboxComponent,
        ButtonComponent,
        InputComponent,
        SelectInputComponent,
        ThemedLoaderComponent,
        LucideAngularModule,
      ],
      providers: [
        { provide: EmergencyInformationService, useValue: emergencyAccessService },
        { provide: ToastService, useValue: toastService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(EmergencyAccessComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should create the component and initialize forms', () => {
    fixture.detectChanges();

    expect(component).toBeTruthy();
    expect(component['EmergencyContactForm']).toBeInstanceOf(FormGroup);
    expect(component['EmergencyAccessForm']).toBeInstanceOf(FormGroup);
    expect(component['emergencyAccessEnabled']).toBeInstanceOf(FormControl);
    expect(component['firstName']).toBeInstanceOf(FormControl);
    expect(emergencyAccessService.getEmergencyAccess).toHaveBeenCalled();
    expect(emergencyAccessService.getEmergencyAccessSettings).toHaveBeenCalled();
  });

  it('should fetch emergency contacts on initialization', fakeAsync(() => {
    emergencyAccessService.getEmergencyAccess.mockReturnValue(
      of({
        success: true,
        message: 'Fetched successfully',
        data: [mockEmergencyContact],
        timestamp: new Date().toISOString(),
      }),
    );
    fixture = TestBed.createComponent(EmergencyAccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    tick();

    expect(component['emergencyContacts']()).toEqual([mockEmergencyContact]);
    expect(component['loadingEmergencyContacts']()).toBe(false);
    expect(toastService.show).not.toHaveBeenCalled();
  }));

  it('should handle error when fetching emergency contacts', fakeAsync(() => {
    emergencyAccessService.getEmergencyAccess.mockReturnValue(
      throwError(() => new Error('Fetch error')),
    );
    fixture = TestBed.createComponent(EmergencyAccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    tick();

    expect(component['emergencyContacts']()).toEqual([]);
    expect(component['loadingEmergencyContacts']()).toBe(false);
    expect(toastService.show).toHaveBeenCalledWith(
      toastNotifications.operations.fail,
      toastNotifications.status.error,
      'Failed to load this resource, try again',
    );
  }));
  it('should fetch emergency access settings on initialization', fakeAsync(() => {
    fixture.detectChanges();
    tick();

    expect(component['emergencyAccessEnabled'].value).toBe(true);
    expect(component['includeContactInfo'].value).toBe(true);
    expect(component['includeMedicalHistory'].value).toBe(false);
    expect(component['loadingEmergencySettings']()).toBe(false);
    expect(toastService.show).not.toHaveBeenCalled();
  }));

  it('should handle error when fetching emergency settings', fakeAsync(() => {
    emergencyAccessService.getEmergencyAccessSettings.mockReturnValue(
      throwError(() => new Error('Settings error')),
    );
    fixture = TestBed.createComponent(EmergencyAccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    tick();

    expect(component['loadingEmergencySettings']()).toBe(false);
    expect(toastService.show).toHaveBeenCalledWith(
      toastNotifications.operations.fail,
      toastNotifications.status.error,
      'Failed to load this resource, try again',
    );
  }));

  it('should open modal for creating a new contact', () => {
    component['toggleCreate']();
    expect(component['isModalOpen']()).toBe(true);
    expect(component['actionType']()).toBe('CREATE');
    expect(component['selectedContactId']()).toBeNull();
    expect(component['EmergencyContactForm'].pristine).toBe(true);
  });

  it('should open modal for updating an existing contact', () => {
    component['toggleUpdate'](mockEmergencyContact);
    expect(component['isModalOpen']()).toBe(true);
    expect(component['actionType']()).toBe('UPDATE');
    expect(component['selectedContactId']()).toBe(1);
    expect(component['firstName'].value).toBe('John');
    expect(component['lastName'].value).toBe('Doe');
  });

  it('should close modal and reset form', () => {
    component['toggleUpdate'](mockEmergencyContact);
    component['toggleModal']();
    expect(component['isModalOpen']()).toBe(false);
    expect(component['selectedContactId']()).toBeNull();
    expect(component['EmergencyContactForm'].pristine).toBe(true);
  });

  it('should create emergency contact successfully', fakeAsync(() => {
    component['EmergencyContactForm'].setValue(mockEmergencyContactForForm);
    emergencyAccessService.createEmergencyInfo.mockReturnValue(
      of({
        success: true,
        message: 'Record created successfully',
        data: [mockEmergencyContact],
        timestamp: new Date().toISOString(),
      }),
    );
    fixture.detectChanges();

    component['toggleAction']('CREATE');
    tick();

    expect(emergencyAccessService.createEmergencyInfo).toHaveBeenCalledWith(
      mockEmergencyContactForForm,
    );
    expect(component['emergencyContacts']()).toContainEqual(mockEmergencyContactForForm);
    expect(component['isModalOpen']()).toBe(false);
    expect(toastService.show).toHaveBeenCalledWith(
      'Created Successfully',
      'success',
      'Record created successfully',
    );
    expect(component['isUpdating']()).toBe(false);
  }));

  it('should not create emergency contact if form is invalid', () => {
    component['EmergencyContactForm'].reset();
    component['toggleAction']('CREATE');

    expect(emergencyAccessService.createEmergencyInfo).not.toHaveBeenCalled();
    expect(toastService.show).toHaveBeenCalledWith(
      'Operation Failed',
      'error',
      'Fill all required fields',
    );
    expect(component['isUpdating']()).toBe(false);
  });

  it('should handle error when creating emergency contact', fakeAsync(() => {
    component['EmergencyContactForm'].setValue(mockEmergencyContactForForm);
    emergencyAccessService.createEmergencyInfo.mockReturnValue(
      throwError(() => new Error('Create error')),
    );
    fixture.detectChanges();

    component['toggleAction']('CREATE');
    tick();

    expect(toastService.show).toHaveBeenCalledWith(
      toastNotifications.operations.fail,
      toastNotifications.status.error,
      'Failed to load this resource, try again',
    );
    expect(component['isUpdating']()).toBe(false);
  }));

  it('should update emergency contact successfully', fakeAsync(() => {
    component['toggleUpdate'](mockEmergencyContact);
    component['EmergencyContactForm'].setValue(mockEmergencyContactForForm);
    emergencyAccessService.updateEmergencyInfo.mockReturnValue(
      of({
        success: true,
        message: 'Updated successfully',
        data: [mockEmergencyContact],
      }),
    );
    fixture.detectChanges();

    component['toggleAction']('UPDATE');
    tick();

    expect(emergencyAccessService.updateEmergencyInfo).toHaveBeenCalledWith(
      1,
      mockEmergencyContactForForm,
    );
    expect(component['isModalOpen']()).toBe(false);
    expect(toastService.show).toHaveBeenCalledWith(
      'Updated Successfully',
      'success',
      'Updated successfully',
    );
    expect(component['isUpdating']()).toBe(false);
  }));
  it('should not update emergency contact if form is invalid', () => {
    component['toggleUpdate'](mockEmergencyContact);
    component['EmergencyContactForm'].reset();
    component['toggleAction']('UPDATE');

    expect(emergencyAccessService.updateEmergencyInfo).not.toHaveBeenCalled();
    expect(toastService.show).toHaveBeenCalledWith(
      'Operation Failed',
      'error',
      'Fill all required fields',
    );
  });

  it('should not update emergency contact if no contact is selected', () => {
    component['actionType'].set('UPDATE');
    component['EmergencyContactForm'].setValue(mockEmergencyContactForForm);
    component['toggleAction']('UPDATE');

    expect(emergencyAccessService.updateEmergencyInfo).not.toHaveBeenCalled();
    expect(toastService.show).toHaveBeenCalledWith(
      'Operation Failed',
      'error',
      'No contact selected for update',
    );
  });

  it('should update emergency access settings successfully', fakeAsync(() => {
    emergencyAccessService.updateEmergencyAccessSettings.mockReturnValue(
      of(mockedEmergencySettingsResponse),
    );
    fixture.detectChanges();

    component['EmergencyAccessForm'].setValue(mockEmergencySettings);
    component['updateEmergencyAccessSettings']();
    tick();

    expect(emergencyAccessService.updateEmergencyAccessSettings).toHaveBeenCalledWith(
      mockEmergencySettings,
    );
    expect(toastService.show).toHaveBeenCalledWith(
      toastNotifications.operations.update,
      toastNotifications.status.success,
      'Fetched successfully',
    );
    expect(component['isUpdating']()).toBe(false);
    expect(component['loadingEmergencySettings']()).toBe(false);
  }));

  it('should handle error when updating emergency access settings', fakeAsync(() => {
    emergencyAccessService.updateEmergencyAccessSettings.mockReturnValue(
      throwError(() => new Error('Update error')),
    );
    fixture.detectChanges();

    component['EmergencyAccessForm'].setValue(mockEmergencySettings);
    component['updateEmergencyAccessSettings']();
    tick();

    expect(toastService.show).toHaveBeenCalledWith(
      'Operation Failed',
      'error',
      'Failed to load this resource, try again',
    );
    expect(component['isUpdating']()).toBe(false);
    expect(component['loadingEmergencySettings']()).toBe(false);
  }));
});
