/* eslint-disable no-unused-vars */
import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  effect,
  OnInit,
  inject,
} from '@angular/core';
import { FormControl } from '@angular/forms';
import { InputComponent } from '@shared/components/input/input.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { Permission, Role } from '@shared/models';
import { sortOptions } from '@shared/constants/user';
import { filterRolesBySearchTerm } from '@shared/utils/sorting/user';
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
  public allRoles: Role[] = [];
  public filteredRoles: Role[] = this.allRoles;
  public paginatedRole: Role[] = [];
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

  public currentPage = 1;
  public itemsPerPage = 8;
  public totalItems = 0;
  public totalPages = 0;
  public visiblePages: number[] = [];

  constructor(
    private readonly cdr: ChangeDetectorRef,
    private roleService: RoleService,
  ) {
    effect(() => {
      this.applyFilters();
    });

    this.searchTerm.valueChanges.subscribe(() => {
      this.currentPage = 1;
      this.applyFilters();
    });
  }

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
        this.applyFilters();
        this.showRoleModal = false;
        this.toast.show(
          toastNotifications.operations.create,
          toastNotifications.status.success as ToastStatus,
          response.message,
        );
      },
      error: (error) => {
        this.toast.show(
          toastNotifications.faildOperations.create,
          toastNotifications.status.error as ToastStatus,
          error.message,
        );
      },
    });
    this.applyFilters();
  }

  public updateRole(id: number, roleData: Role): void {
    this.roleService.updateRole({ id, roleData }).subscribe({
      next: (response) => {
        this.applyFilters();
        this.showRoleModal = false;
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
    this.allRoles = this.allRoles.map((role) => (role.id === id ? { ...role, ...roleData } : role));
    this.applyFilters();
  }
  public updateRoleStatus(id: number): void {
    this.roleService.updateRoleStatus(id).subscribe({
      next: (response) => {
        this.applyFilters();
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
    this.applyFilters();
  }

  private confirmDeleteRole(id: number): void {
    this.roleService.deleteRole(id).subscribe({
      next: (response) => {
        this.applyFilters();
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
    this.applyFilters();
  }

  public closeRoleModal(): void {
    this.showRoleModal = false;
    this.rolePendingAction = null;
  }

  public confirmAction(): void {
    if (!this.rolePendingAction || !this.confirmationAction) return;

    if (this.confirmationAction === 'toggle-status') {
      this.updateRoleStatus(this.rolePendingAction.id!);
      this.fetchRoles();
      this.rolePendingAction.status =
        this.rolePendingAction.status === 'Active' ? 'Inactive' : 'Active';
    } else if (this.confirmationAction === 'delete') {
      this.allRoles = this.allRoles.filter((role) => role.id !== this.rolePendingAction?.id);
      this.confirmDeleteRole(this.rolePendingAction.id!);
      this.fetchRoles();
    }

    this.applyFilters();
    this.closeRoleModal();
  }

  public closeConfirmationModal(): void {
    this.showConfirmationModal = false;
    this.confirmationAction = null;
    this.rolePendingAction = null;
  }

  public onSortSelected(sortId: string): void {
    this.currentSort = this.currentSort === sortId ? null : sortId;
    this.currentPage = 1;
    this.applyFilters();
  }

  public goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePaginatedRoles();
      this.updateVisiblePages();
      this.cdr.markForCheck();
    }
  }

  public goToPreviousPage(): void {
    if (this.currentPage > 1) {
      this.goToPage(this.currentPage - 1);
    }
  }

  public goToNextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.goToPage(this.currentPage + 1);
    }
  }

  public get startItem(): number {
    return (this.currentPage - 1) * this.itemsPerPage + 1;
  }

  public get endItem(): number {
    return Math.min(this.currentPage * this.itemsPerPage, this.totalItems);
  }

  public applyFilters(): void {
    let result = [...this.allRoles];

    const search = this.searchTerm.value?.trim();
    if (search) {
      result = filterRolesBySearchTerm(result, search);
    }

    this.filteredRoles = result;
    this.totalItems = result.length;
    this.totalPages = Math.ceil(this.totalItems / this.itemsPerPage);

    if (this.currentPage > this.totalPages && this.totalPages > 0) {
      this.currentPage = this.totalPages;
    }

    this.updatePaginatedRoles();
    this.updateVisiblePages();
    this.cdr.markForCheck();
  }

  private updatePaginatedRoles(): void {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedRole = this.filteredRoles.slice(startIndex, endIndex);
  }

  private updateVisiblePages(): void {
    const maxVisiblePages = 5;
    const pages: number[] = [];

    if (this.totalPages <= maxVisiblePages) {
      for (let i = 1; i <= this.totalPages; i++) {
        pages.push(i);
      }
    } else {
      let startPage = Math.max(1, this.currentPage - Math.floor(maxVisiblePages / 2));
      const endPage = Math.min(this.totalPages, startPage + maxVisiblePages - 1);

      if (endPage - startPage + 1 < maxVisiblePages) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }
    }

    this.visiblePages = pages;
  }

  fetchPermissions(): void {
    this.roleService.getPermissions().subscribe({
      next: (response) => {
        this.permissions = response.data;
        this.toast.show(
          toastNotifications.operations.fetch,
          toastNotifications.status.success as ToastStatus,
          response.message,
        );
      },
      error: (error) => {
        this.toast.show(
          toastNotifications.faildOperations.fetch,
          toastNotifications.status.error as ToastStatus,
          error.error.message,
        );
      },
    });
  }

  fetchRoles(): void {
    this.roleService.getRoles().subscribe({
      next: (response) => {
        this.allRoles = response.data;
        this.toast.show(
          toastNotifications.operations.fetch,
          toastNotifications.status.success as ToastStatus,
          response.message,
        );
      },
      error: (error) => {
        this.toast.show(
          toastNotifications.faildOperations.fetch,
          toastNotifications.status.error as ToastStatus,
          error.error.message,
        );
      },
    });
  }

  ngOnInit(): void {
    this.fetchPermissions();
    this.fetchRoles();
  }
}
