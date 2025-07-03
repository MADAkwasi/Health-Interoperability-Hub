import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  input,
  OnInit,
  output,
} from '@angular/core';
import { FormGroup, ReactiveFormsModule, FormControl, Validators } from '@angular/forms';
import { LucideAngularModule, X } from 'lucide-angular';
import { Role, Permission } from '@shared/models';
import { checkFieldErrors } from '@shared/utils/helpers/errorHandlers';
import {
  ModalComponent,
  InputComponent,
  CheckboxComponent,
  LoaderComponent,
} from '@shared/components';

@Component({
  selector: 'app-role-form-modal',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputComponent,
    CheckboxComponent,
    LucideAngularModule,
    ModalComponent,
    LoaderComponent,
  ],
  templateUrl: './role-form-modal.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoleFormModalComponent implements OnInit {
  public readonly role = input<Role | null>(null);
  public readonly isEditMode = input<boolean>(false);
  public readonly updating = input<boolean>(false);
  public readonly gettingPermissions = input<boolean>(false);

  public readonly isOpen = input<boolean>(false);
  public readonly closeModalEvent = output<void>();
  public readonly roleData = output<{ id?: number; data: Role; action: 'CREATE' | 'UPDATE' }>();
  protected readonly checkFieldError = checkFieldErrors;
  public readonly RoleName = new FormControl('');
  public readonly dummy = new FormControl('');

  public readonly RoleDescription = new FormControl('');
  public readonly permissions = input<Permission[]>([]);
  private readonly changeDetectionRef = inject(ChangeDetectorRef);
  public roleForm!: FormGroup;

  public permissionControls: Record<string, FormControl> = {};

  public icons = { X };

  ngOnInit(): void {
    this.changeDetectionRef.markForCheck();
    this.initializeForm();
  }

  public initializeForm(): void {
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

  public toCamelCase(str: string): string {
    return str
      .split(/[^a-zA-Z0-9]+/)
      .map((word, index) =>
        index === 0
          ? word.toLowerCase()
          : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
      )
      .join('');
  }

  public formatPermissionName(name: string): string {
    return name
      .toLowerCase()
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  public get nameControl(): FormControl {
    return this.roleForm.get('name') as FormControl;
  }

  public get descriptionControl(): FormControl {
    return this.roleForm.get('description') as FormControl;
  }

  public getPermissionControl(name: string): FormControl {
    const controlName = this.toCamelCase(name);
    const permissionsGroup = this.roleForm.get('permissions') as FormGroup;

    if (!permissionsGroup.get(controlName)) {
      permissionsGroup.addControl(controlName, new FormControl(false));
      this.permissionControls[controlName] = permissionsGroup.get(controlName) as FormControl;
    }

    return permissionsGroup.get(controlName) as FormControl;
  }

  public resetFormControls(): void {
    this.nameControl.reset('');
    this.descriptionControl.reset('');

    Object.values(this.permissionControls).forEach((control) => {
      control.reset(false);
    });
    this.roleForm.markAsUntouched();
    this.roleForm.markAsPristine();
  }

  public onCloseModal(): void {
    this.resetFormControls();
    this.closeModalEvent.emit();
  }

  public toggleAction(): void {
    if (this.roleForm.invalid) {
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
            active: this.role()?.active,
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
    this.resetFormControls();
  }
}
