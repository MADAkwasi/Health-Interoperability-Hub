import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditRoleModalComponent } from './edit-role-modal.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '@shared/components/button/button.component';
import { InputComponent } from '@shared/components/input/input.component';
import { CheckboxComponent } from '@shared/components/custom-checkbox/custom-checkbox.component';
import { LucideAngularModule } from 'lucide-angular';
import { Role } from '@shared/models';

describe('EditRoleModalComponent', () => {
  let component: EditRoleModalComponent;
  let fixture: ComponentFixture<EditRoleModalComponent>;

  const mockRole: Partial<Role> = {
    id: 1,
    name: 'Test Role',
    description: 'Test Description',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        EditRoleModalComponent,
        ReactiveFormsModule,
        ButtonComponent,
        InputComponent,
        CheckboxComponent,
        LucideAngularModule,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(EditRoleModalComponent);
    component = fixture.componentInstance;
    // Set the role input signal
    Object.defineProperty(component, 'role', {
      get: () => () => mockRole as Role,
    });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with empty form controls', () => {
    expect(component.RoleName.value).toBe('');
    expect(component.RoleDescription.value).toBe('');
    expect(component.canViewRecordsPermission.value).toBe(false);
    expect(component.canDownloadRecordsPermission.value).toBe(false);
    expect(component.canManageSharing.value).toBe(false);
    expect(component.canCreateEmergencyContact.value).toBe(false);
    expect(component.canManagePatientPermission.value).toBe(false);
    expect(component.canMessageProviders.value).toBe(false);
    expect(component.canViewPatientsMedicalRecords.value).toBe(false);
    expect(component.canCreateNotes.value).toBe(false);
    expect(component.canUploadDocuments.value).toBe(false);
    expect(component.canMessagePatientsAndOtherProviders.value).toBe(false);
    expect(component.canExportData.value).toBe(false);
  });

  it('should emit closeModalEvent when onCloseModal is called', () => {
    const spy = jest.spyOn(component.closeModalEvent, 'emit');
    component.onCloseModal();
    expect(spy).toHaveBeenCalled();
  });

  it('should emit save event with role id when saveChanges is called', () => {
    const spy = jest.spyOn(component.save, 'emit');
    component.saveChanges();
    expect(spy).toHaveBeenCalledWith(mockRole.id);
  });

  it('should not emit save event when role is undefined', () => {
    const spy = jest.spyOn(component.save, 'emit');
    // Set role to undefined
    Object.defineProperty(component, 'role', {
      get: () => () => undefined,
    });
    component.saveChanges();
    expect(spy).not.toHaveBeenCalled();
  });

  it('should reset all form controls when resetFormControls is called', () => {
    component.RoleName.setValue('Test Role');
    component.RoleDescription.setValue('Test Description');
    component.canViewRecordsPermission.setValue(true);

    component.resetFormControls();

    expect(component.RoleName.value).toBe('');
    expect(component.RoleDescription.value).toBe('');
    expect(component.canViewRecordsPermission.value).toBe(false);
    expect(component.canDownloadRecordsPermission.value).toBe(false);
    expect(component.canManageSharing.value).toBe(false);
    expect(component.canCreateEmergencyContact.value).toBe(false);
    expect(component.canManagePatientPermission.value).toBe(false);
    expect(component.canMessageProviders.value).toBe(false);
    expect(component.canViewPatientsMedicalRecords.value).toBe(false);
    expect(component.canCreateNotes.value).toBe(false);
    expect(component.canUploadDocuments.value).toBe(false);
    expect(component.canMessagePatientsAndOtherProviders.value).toBe(false);
    expect(component.canExportData.value).toBe(false);
  });
});
