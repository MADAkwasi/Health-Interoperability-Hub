import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RoleFormModalComponent } from './role-form-modal.component';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { ButtonComponent } from '@shared/components/button/button.component';
import { InputComponent } from '@shared/components/input/input.component';
import { CheckboxComponent } from '@shared/components/custom-checkbox/custom-checkbox.component';
import { LucideAngularModule } from 'lucide-angular';
import { Role, Permission } from '@shared/models';

describe('RoleFormModalComponent', () => {
  let component: RoleFormModalComponent;
  let fixture: ComponentFixture<RoleFormModalComponent>;

  const mockRole: Role = {
    id: 1,
    name: 'Role Name',
    description: 'Test Description',
    status: 'Active',
    createdAt: new Date().toISOString(),
    permissions: [1, 2],
  };

  const mockPermissions: Permission[] = [
    { id: 1, name: 'CREATE_USER' },
    { id: 2, name: 'EDIT_USER' },
    { id: 3, name: 'DELETE_USER' },
  ];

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
    fixture.componentRef.setInput('permissions', mockPermissions);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Initialization', () => {
    it('should initialize in add mode by default', () => {
      expect(component.isEditMode()).toBeFalsy();
    });

    it('should initialize form with empty values in add mode', () => {
      expect(component.nameControl.value).toBe('');
      expect(component.descriptionControl.value).toBe('');
    });

    it('should initialize form with role values in edit mode', () => {
      fixture.componentRef.setInput('role', mockRole);
      fixture.componentRef.setInput('isEditMode', true);
      component.initializeForm();

      expect(component.nameControl.value).toBe(mockRole.name);
      expect(component.descriptionControl.value).toBe(mockRole.description);
    });

    it('should initialize permission controls with correct values', () => {
      fixture.componentRef.setInput('role', mockRole);
      fixture.componentRef.setInput('isEditMode', true);
      component.initializeForm();

      expect(component.getPermissionControl('CREATE_USER').value).toBe(true);
      expect(component.getPermissionControl('EDIT_USER').value).toBe(true);
      expect(component.getPermissionControl('DELETE_USER').value).toBe(false);
    });
  });

  describe('Form Validation', () => {
    it('should mark form as invalid when empty', () => {
      expect(component.roleForm.valid).toBeFalsy();
    });

    it('should mark form as valid when required fields are filled', () => {
      component.nameControl.setValue('Test Role');
      component.descriptionControl.setValue('Test Description');

      expect(component.roleForm.valid).toBeTruthy();
    });

    it('should mark name as invalid when empty', () => {
      component.nameControl.setValue('');
      component.nameControl.markAsTouched();

      expect(component.nameControl.valid).toBeFalsy();
      expect(component.nameControl.errors?.['required']).toBeTruthy();
    });

    it('should mark description as invalid when empty', () => {
      component.descriptionControl.setValue('');
      component.descriptionControl.markAsTouched();

      expect(component.descriptionControl.valid).toBeFalsy();
      expect(component.descriptionControl.errors?.['required']).toBeTruthy();
    });
  });

  describe('UI Elements', () => {
    it('should show correct title in add mode', () => {
      const compiled = fixture.nativeElement;
      expect(compiled.querySelector('h2').textContent).toContain('Create New Role');
    });

    it('should show correct title in edit mode', () => {
      fixture.componentRef.setInput('isEditMode', true);
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      expect(compiled.querySelector('h2').textContent).toContain('Edit Role');
    });

    it('should show role name as placeholder in edit mode', () => {
      fixture.componentRef.setInput('role', mockRole);
      fixture.componentRef.setInput('isEditMode', true);
      fixture.detectChanges();

      const input = fixture.nativeElement.querySelector('app-input');
      expect(input.getAttribute('ng-reflect-placeholder')).toBe(mockRole.name);
    });

    it('should show default placeholder in add mode', () => {
      const input = fixture.nativeElement.querySelector('app-input');
      expect(input.getAttribute('ng-reflect-placeholder')).toBe('Role Name');
    });
  });

  describe('Event Emitters', () => {
    it('should emit closeModalEvent when close button is clicked', () => {
      const closeSpy = jest.spyOn(component.closeModalEvent, 'emit');
      const closeButton = fixture.nativeElement.querySelector('button');
      closeButton.click();
      expect(closeSpy).toHaveBeenCalled();
    });

    it('should emit roleData with CREATE action in add mode', () => {
      const emitSpy = jest.spyOn(component.roleData, 'emit');

      component.nameControl.setValue('New Role');
      component.descriptionControl.setValue('New Description');
      component.getPermissionControl('CREATE_USER').setValue(true);

      component.toggleAction();

      expect(emitSpy).toHaveBeenCalledWith({
        data: {
          name: 'New Role',
          description: 'New Description',
          permissions: [1],
        },
        action: 'CREATE',
      });
    });

    it('should emit roleData with UPDATE action in edit mode', () => {
      const emitSpy = jest.spyOn(component.roleData, 'emit');
      fixture.componentRef.setInput('isEditMode', true);
      fixture.componentRef.setInput('role', mockRole);

      component.initializeForm();

      component.nameControl.setValue('Updated Role');
      component.descriptionControl.setValue('Updated Description');
      component.getPermissionControl('DELETE_USER').setValue(true);

      component.toggleAction();

      expect(emitSpy).toHaveBeenCalledWith({
        id: 1,
        data: {
          name: 'Updated Role',
          description: 'Updated Description',
          permissions: [1, 2, 3],
          status: 'Active',
          createdAt: mockRole.createdAt,
        },
        action: 'UPDATE',
      });
    });

    it('should not emit roleData when form is invalid', () => {
      const emitSpy = jest.spyOn(component.roleData, 'emit');

      component.nameControl.setValue('');
      component.descriptionControl.setValue('');

      component.toggleAction();

      expect(emitSpy).not.toHaveBeenCalled();
    });
  });

  describe('Helper Methods', () => {
    it('should convert string to camelCase', () => {
      expect(component.toCamelCase('TEST_PERMISSION')).toBe('testPermission');
      expect(component.toCamelCase('ANOTHER_TEST')).toBe('anotherTest');
    });

    it('should format permission name correctly', () => {
      expect(component.formatPermissionName('CREATE_USER')).toBe('Create User');
      expect(component.formatPermissionName('EDIT_ROLE')).toBe('Edit Role');
    });
  });

  describe('Form Controls Accessors', () => {
    it('should return name control', () => {
      expect(component.nameControl).toBeInstanceOf(FormControl);
    });

    it('should return description control', () => {
      expect(component.descriptionControl).toBeInstanceOf(FormControl);
    });

    it('should return permission control', () => {
      const control = component.getPermissionControl('CREATE_USER');
      expect(control).toBeInstanceOf(FormControl);
    });
  });
});
