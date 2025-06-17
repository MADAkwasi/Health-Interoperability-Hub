import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddRoleModalComponent } from './add-role-modal.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '@shared/components/button/button.component';
import { InputComponent } from '@shared/components/input/input.component';
import { CheckboxComponent } from '@shared/components/custom-checkbox/custom-checkbox.component';
import { LucideAngularModule } from 'lucide-angular';

describe('AddRoleModalComponent', () => {
  let component: AddRoleModalComponent;
  let fixture: ComponentFixture<AddRoleModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AddRoleModalComponent,
        ReactiveFormsModule,
        ButtonComponent,
        InputComponent,
        CheckboxComponent,
        LucideAngularModule,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AddRoleModalComponent);
    component = fixture.componentInstance;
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

  it('should emit closeModalEvent when closeModal is called', () => {
    const spy = jest.spyOn(component.closeModalEvent, 'emit');
    component.closeModal();
    expect(spy).toHaveBeenCalled();
  });

  it('should emit create event when createRole is called', () => {
    const spy = jest.spyOn(component.create, 'emit');
    component.createRole();
    expect(spy).toHaveBeenCalled();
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
