/* eslint-disable no-unused-vars */
import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  input,
  OnInit,
  output,
} from '@angular/core';
import { FormGroup, ReactiveFormsModule, FormControl, Validators } from '@angular/forms';
import { ButtonComponent } from '@shared/components/button/button.component';
import { InputComponent } from '@shared/components/input/input.component';
import { CheckboxComponent } from '@shared/components/custom-checkbox/custom-checkbox.component';
import { LucideAngularModule, X } from 'lucide-angular';
import { Role, Permission } from '@shared/models';
import { AuthService } from '@core/services/auth/auth.service';
import { checkFieldErrors } from '@shared/utils/helpers/errorHandlers';

@Component({
  selector: 'app-role-form-modal',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonComponent,
    InputComponent,
    CheckboxComponent,
    LucideAngularModule,
  ],
  templateUrl: './role-form-modal.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoleFormModalComponent implements OnInit {
  role = input<Role | null>(null);
  isEditMode = input<boolean>(false);
  closeModalEvent = output<void>();
  roleData = output<{ id?: number; data: Role; action: 'CREATE' | 'UPDATE' }>();
  protected readonly checkFieldError = checkFieldErrors;

  public RoleName = new FormControl('');
  public RoleDescription = new FormControl('');
  public permissions = input<Permission[]>([]);
  public roleForm!: FormGroup;

  public permissionControls: Record<string, FormControl> = {};

  public icons = { X };

  constructor(
    private authService: AuthService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.cdr.markForCheck();
    this.initializeForm();
  }

  initializeForm(): void {
    const name = this.role()?.name ?? '';
    const description = this.role()?.description ?? '';

    const permissionGroup: Record<string, FormControl> = {};
    this.permissions().forEach((permission) => {
      const controlName = this.toCamelCase(permission.name);
      const hasPermission = this.role()?.permissions?.includes(permission.id) ?? false;
      permissionGroup[controlName] = new FormControl(hasPermission);
    });

    this.permissionControls = permissionGroup;

    this.roleForm = new FormGroup({
      name: new FormControl(name, Validators.required),
      description: new FormControl(description, Validators.required),
      permissions: new FormGroup(permissionGroup),
    });
  }

  toCamelCase(str: string): string {
    return str
      .toLowerCase()
      .replace(/[^a-zA-Z0-9]+(.)/g, (_, character) => character.toUpperCase())
      .replace(/\s+/g, '');
  }
  formatPermissionName(name: string): string {
    return name
      .toLowerCase()
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  get nameControl(): FormControl {
    return this.roleForm.get('name') as FormControl;
  }

  get descriptionControl(): FormControl {
    return this.roleForm.get('description') as FormControl;
  }

  getPermissionControl(name: string): FormControl {
    return this.roleForm.get('permissions')?.get(this.toCamelCase(name)) as FormControl;
  }

  onCloseModal(): void {
    this.closeModalEvent.emit();
  }

  toggleAction(): void {
    if (this.roleForm.invalid) {
      console.warn('Form is invalid');
      this.roleForm.markAllAsTouched();
      return;
    }

    const selectedPermissions = this.permissions().filter((permission) => {
      const controlName = this.toCamelCase(permission.name);
      return this.permissionControls[controlName]?.value === true;
    });

    const name = this.nameControl.value ?? '';
    const description = this.descriptionControl.value ?? '';

    const roleFormData: Role = {
      name,
      description,
      permissions: selectedPermissions.map((permission) => permission.id),
      ...(this.isEditMode() && this.role()
        ? {
            status: this.role()?.status,
            createdAt: this.role()?.createdAt,
          }
        : {}),
    };

    if (this.isEditMode() && this.role()) {
      this.roleData.emit({
        id: this.role()?.id,
        data: roleFormData,
        action: 'UPDATE',
      });
    } else {
      this.roleData.emit({
        data: roleFormData,
        action: 'CREATE',
      });
    }
  }

  resetFormControls(): void {
    this.RoleName.reset('');
    this.RoleDescription.reset('');
    Object.values(this.permissionControls).forEach((control) => control.reset(false));
  }
}
