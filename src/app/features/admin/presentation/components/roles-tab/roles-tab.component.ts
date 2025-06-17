/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-unused-vars */
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, effect } from '@angular/core';
import { FormControl } from '@angular/forms';
import { InputComponent } from '@shared/components/input/input.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { Role } from '@shared/models';
import { mockedRoles, sortOptions } from '@shared/constants/user';
import { filterRolesBySearchTerm } from '@shared/utils/sorting/user';
import { LucideAngularModule, Search, X } from 'lucide-angular';
import { AddRoleModalComponent } from './add-role-modal/add-role-modal.component';
import { EditRoleModalComponent } from './edit-role-modal/edit-role-modal.component';

@Component({
  selector: 'app-roles-tab',
  templateUrl: './roles-tab.component.html',
  imports: [
    CommonModule,
    InputComponent,
    ButtonComponent,
    LucideAngularModule,
    AddRoleModalComponent,
    EditRoleModalComponent,
  ],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RolesTabComponent {
  public allRoles: Role[] = mockedRoles;
  public filteredRoles: Role[] = this.allRoles;
  public paginatedRole: Role[] = [];
  protected options = sortOptions;
  public icons = { Search, X };

  public searchTerm: FormControl = new FormControl('');

  public currentSort: string | null = null;
  public openModalRoleId: number | null = null;
  public selectedRole: Role | null = null;
  public actionsModalOpen = false;
  public showAddRoleModal = false;
  public showConfirmationModal = false;
  public showEditModal = false;
  public confirmationAction: 'toggle-status' | 'delete' | null = null;
  public rolePendingAction: Role | null = null;

  public currentPage = 1;
  public itemsPerPage = 8;
  public totalItems = 0;
  public totalPages = 0;
  public visiblePages: number[] = [];

  constructor(private readonly cdr: ChangeDetectorRef) {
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

  public createRole(): void {
    this.showAddRoleModal = false;
  }

  public editRole(role: Role, event: Event): void {
    event.stopPropagation();
    this.rolePendingAction = role;
    this.showEditModal = true;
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

  public saveChanges(id: number): void {
    this.showEditModal = false;
    this.openModalRoleId = null;
  }

  public confirmAction(): void {
    if (!this.rolePendingAction || !this.confirmationAction) return;

    if (this.confirmationAction === 'toggle-status') {
      this.rolePendingAction.status =
        this.rolePendingAction.status === 'Active' ? 'Inactive' : 'Active';
    } else if (this.confirmationAction === 'delete') {
      this.allRoles = this.allRoles.filter((role) => role.id !== this.rolePendingAction?.id);
    }

    this.applyFilters();
    this.closeEditModal();
    this.openModalRoleId = null;
  }

  public closeEditModal(): void {
    this.showEditModal = false;
    this.confirmationAction = null;
    this.rolePendingAction = null;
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

  private applyFilters(): void {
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
}
