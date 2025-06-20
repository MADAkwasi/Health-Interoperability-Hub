import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RoleFormModalComponent } from './role-form-modal.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '@shared/components/button/button.component';
import { InputComponent } from '@shared/components/input/input.component';
import { CheckboxComponent } from '@shared/components/custom-checkbox/custom-checkbox.component';
import { LucideAngularModule } from 'lucide-angular';
import { Role } from '@shared/models';
import { By } from '@angular/platform-browser';

describe('RoleFormModalComponent', () => {
  let component: RoleFormModalComponent;
  let fixture: ComponentFixture<RoleFormModalComponent>;

  const mockRole: Partial<Role> = {
    id: 1,
    name: 'Test Role',
    description: 'Test Description',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RoleFormModalComponent,
        ReactiveFormsModule,
        ButtonComponent,
        InputComponent,
        CheckboxComponent,
        LucideAngularModule,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(RoleFormModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize in add mode by default', () => {
    expect(component.isEditMode()).toBeFalsy();
  });

  it('should show correct title in add mode', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('h2').textContent).toContain('Create New Role');
  });

  it('should show correct title in edit mode', () => {
    Object.defineProperty(component, 'isEditMode', {
      get: () => () => true,
    });
    Object.defineProperty(component, 'role', {
      get: () => () => mockRole as Role,
    });
    fixture.detectChanges();

    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('h2').textContent).toContain('Edit Role');
  });

  it('should emit closeModalEvent when close button is clicked', () => {
    const closeSpy = jest.spyOn(component.closeModalEvent, 'emit');
    const closeButton = fixture.nativeElement.querySelector('button');
    closeButton.click();
    expect(closeSpy).toHaveBeenCalled();
  });

  it('should emit save event with role id in edit mode', () => {
    Object.defineProperty(component, 'isEditMode', {
      get: () => () => true,
    });
    Object.defineProperty(component, 'role', {
      get: () => () => mockRole as Role,
    });
    fixture.detectChanges();

    const saveSpy = jest.spyOn(component.save, 'emit');
    const saveButton = fixture.debugElement.query(By.css('app-button:last-child'));
    saveButton.triggerEventHandler('clickEvent');
    fixture.detectChanges();

    expect(saveSpy).toHaveBeenCalledWith(mockRole.id);
  });

  it('should emit save event without id in add mode', () => {
    const saveSpy = jest.spyOn(component.save, 'emit');
    const saveButton = fixture.debugElement.query(By.css('app-button:last-child'));
    saveButton.triggerEventHandler('clickEvent');
    fixture.detectChanges();

    expect(saveSpy).toHaveBeenCalledWith();
  });

  it('should reset all form controls when resetFormControls is called', () => {
    component.RoleName.setValue('Test');
    component.RoleDescription.setValue('Test Description');
    component.canViewRecordsPermission.setValue(true);

    component.resetFormControls();

    expect(component.RoleName.value).toBe('');
    expect(component.RoleDescription.value).toBe('');
    expect(component.canViewRecordsPermission.value).toBeFalsy();
    expect(component.canDownloadRecordsPermission.value).toBeFalsy();
    expect(component.canManageSharing.value).toBeFalsy();
    expect(component.canCreateEmergencyContact.value).toBeFalsy();
    expect(component.canManagePatientPermission.value).toBeFalsy();
    expect(component.canMessageProviders.value).toBeFalsy();
    expect(component.canViewPatientsMedicalRecords.value).toBeFalsy();
    expect(component.canCreateNotes.value).toBeFalsy();
    expect(component.canUploadDocuments.value).toBeFalsy();
    expect(component.canMessagePatientsAndOtherProviders.value).toBeFalsy();
    expect(component.canExportData.value).toBeFalsy();
  });

  it('should show role name as placeholder in edit mode', () => {
    Object.defineProperty(component, 'isEditMode', {
      get: () => () => true,
    });
    Object.defineProperty(component, 'role', {
      get: () => () => mockRole as Role,
    });
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector('app-input');
    expect(input.getAttribute('ng-reflect-placeholder')).toBe(mockRole.name);
  });

  it('should show default placeholder in add mode', () => {
    const input = fixture.nativeElement.querySelector('app-input');
    expect(input.getAttribute('ng-reflect-placeholder')).toBe('Role Name');
  });
});
