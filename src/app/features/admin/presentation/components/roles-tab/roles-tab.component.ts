/* eslint-disable no-unused-vars */
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { FormControl } from '@angular/forms';
import { InputComponent } from '@shared/components/input/input.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { Permission, Role } from '@shared/models';
import { sortOptions } from '@shared/constants/user';
import { LucideAngularModule, Search, X } from 'lucide-angular';
import { RoleFormModalComponent } from './role-form-modal/role-form-modal.component';
import { RoleService } from '@core/services/roles/roles.service';
import { ToastService } from '@core/services/toast/toast.service';
import { toastNotifications, ToastStatus } from '@shared/constants/toast';

@Component({
  selector: 'app-roles-tab',
  templateUrl: './roles-tab.component.html',
  imports: [
    CommonModule,
    InputComponent,
    ButtonComponent,
    LucideAngularModule,
    RoleFormModalComponent,
  ],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RolesTabComponent implements OnInit {
  public allRoles = signal<Role[]>([]);
  protected options = sortOptions;
  public icons = { Search, X };
  public permissions: Permission[] = [];
  private toast = inject(ToastService);
  public searchTerm: FormControl = new FormControl('');

  public currentSort: string | null = null;
  public openModalRoleId: number | null = null;
  public selectedRole: Role | null = null;
  public actionsModalOpen = false;
  public showRoleModal = false;
  public showConfirmationModal = false;
  public confirmationAction: 'toggle-status' | 'delete' | null = null;
  public isEditMode = false;
  public rolePendingAction: Role | null = null;

  constructor(private roleService: RoleService) {}

  public actionsToggle(): void {
    this.actionsModalOpen = !this.actionsModalOpen;
  }

  public selectRole(role: Role): void {
    this.selectedRole = role;
  }

  public toggleRoleModal(roleId: number, event: Event): void {
    event.stopPropagation();
    this.openModalRoleId = this.openModalRoleId === roleId ? null : roleId;
  }

  public openAddRoleModal(): void {
    this.isEditMode = false;
    this.rolePendingAction = null;
    this.showRoleModal = true;
  }

  public editRole(role: Role, event: Event): void {
    event.stopPropagation();
    this.isEditMode = true;
    this.rolePendingAction = role;
    this.showRoleModal = true;
  }

  public toggleRoleStatus(role: Role, event: Event): void {
    event.stopPropagation();
    this.rolePendingAction = role;
    this.confirmationAction = 'toggle-status';
    this.showConfirmationModal = true;
  }

  public deleteRole(role: Role, event: Event): void {
    event.stopPropagation();
    this.rolePendingAction = role;
    this.confirmationAction = 'delete';
    this.showConfirmationModal = true;
  }

  public modalAction(event: { id?: number; data: Role; action: 'CREATE' | 'UPDATE' }): void {
    if (event.action === 'CREATE') {
      this.createRole(event.data);
    } else if (event.action === 'UPDATE' && event.id) {
      this.updateRole(event.id, event.data);
    }
  }

  public createRole(roleData: Role): void {
    this.roleService.createRole(roleData).subscribe({
      next: (response) => {
        this.showRoleModal = false;
        this.toast.show(
          toastNotifications.operations.create,
          toastNotifications.status.success as ToastStatus,
          response.message,
        );
      },
      error: () => {
        this.toast.show(
          toastNotifications.faildOperations.create,
          toastNotifications.status.error as ToastStatus,
          toastNotifications.messages.retry,
        );
      },
    });
  }

  public updateRole(id: number, roleData: Role): void {
    this.roleService.updateRole({ id, roleData }).subscribe({
      next: (response) => {
        this.showRoleModal = false;
        this.toast.show(
          toastNotifications.operations.update,
          toastNotifications.status.success as ToastStatus,
          response.message,
        );
      },
      error: () => {
        this.toast.show(
          toastNotifications.faildOperations.update,
          toastNotifications.status.error as ToastStatus,
          toastNotifications.messages.retry,
        );
      },
    });
  }
  public updateRoleStatus(id: number): void {
    this.roleService.updateRoleStatus(id).subscribe({
      next: (response) => {
        this.toast.show(
          toastNotifications.operations.update,
          toastNotifications.status.success as ToastStatus,
          response.message,
        );
        if (!this.rolePendingAction) return;
        this.rolePendingAction.status =
          this.rolePendingAction.status === 'Active' ? 'Inactive' : 'Active';
        this.fetchRoles();
        this.closeRoleModal();
      },
      error: () => {
        this.toast.show(
          toastNotifications.faildOperations.update,
          toastNotifications.status.error as ToastStatus,
          toastNotifications.messages.retry,
        );
        this.closeRoleModal();
      },
    });
  }

  private confirmDeleteRole(id: number): void {
    this.roleService.deleteRole(id).subscribe({
      next: (response) => {
        this.openModalRoleId = null;
        this.toast.show(
          toastNotifications.operations.update,
          toastNotifications.status.success as ToastStatus,
          response.message,
        );
      },
      error: (error) => {
        this.toast.show(
          toastNotifications.faildOperations.update,
          toastNotifications.status.error as ToastStatus,
          error.message,
        );
      },
    });
  }

  public closeRoleModal(): void {
    this.showRoleModal = false;
    this.rolePendingAction = null;
  }

  public confirmAction(): void {
    if (!this.rolePendingAction || !this.confirmationAction) return;

    if (this.confirmationAction === 'toggle-status') {
      this.updateRoleStatus(this.rolePendingAction.id!);
    } else if (this.confirmationAction === 'delete') {
      this.confirmDeleteRole(this.rolePendingAction.id!);
      this.fetchRoles();
    }
  }

  public closeConfirmationModal(): void {
    this.showConfirmationModal = false;
    this.confirmationAction = null;
    this.rolePendingAction = null;
  }

  fetchPermissions(): void {
    this.roleService.getPermissions().subscribe({
      next: (response) => {
        this.permissions = response.data;
      },
      error: (error) => {
        return error;
      },
    });
  }

  fetchRoles(): void {
    this.roleService.getRoles().subscribe({
      next: (response) => {
        this.allRoles.set(response.data);
      },
      error: (error) => {
        return error;
      },
    });
  }

  ngOnInit(): void {
    this.fetchPermissions();
    this.fetchRoles();
  }
}
