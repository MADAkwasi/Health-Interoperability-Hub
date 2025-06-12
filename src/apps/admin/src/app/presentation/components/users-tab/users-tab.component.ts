import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, effect } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ButtonDropdownComponent } from '../button-dropdown/button-dropdown.component';
import { InputComponent } from '@libs/components/input/input.component';
import { ButtonComponent } from '@libs/components/button/button.component';
import { User } from '@libs/models';
import { mockedUsers, sortOptions } from '@libs/constants/user';
import { sortUsersByCriteria, filterUsersBySearchTerm } from '@libs/utils/sorting/user';
import { LucideAngularModule, Search, X } from 'lucide-angular';
import { SlideToggleComponent } from '@libs/components/slide-toggle/slide-toggle.component';
import { SelectInputComponent } from '@libs/components/select-input/select-input.component';

@Component({
  selector: 'app-users-tab',
  templateUrl: './users-tab.component.html',
  imports: [
    CommonModule,
    ButtonDropdownComponent,
    InputComponent,
    ButtonComponent,
    SlideToggleComponent,
    LucideAngularModule,
    SelectInputComponent,
  ],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersTabComponent {
  protected allUsers: User[] = mockedUsers;
  public filteredUsers: User[] = this.allUsers;
  public paginatedUsers: User[] = [];
  protected options = sortOptions;
  public icons = { Search, X };

  public searchTerm: FormControl = new FormControl('');
  public firstName: FormControl = new FormControl('');
  public lastName: FormControl = new FormControl('');
  public email: FormControl = new FormControl('');

  public currentSort: string | null = null;
  public openModalUserId: number | null = null;
  public selectedUser: User | null = null;
  public actionsModalOpen = false;
  public showAddUserModal = false;
  public showConfirmationModal = false;
  public showEditModal = false;
  public roleControl = new FormControl('');
  public departmentControl = new FormControl('');
  public confirmationAction: 'toggle-status' | 'delete' | null = null;
  public userPendingAction: User | null = null;

  public currentPage = 1;
  public itemsPerPage = 8;
  public totalItems = 0;
  public totalPages = 0;
  public visiblePages: number[] = [];

  // eslint-disable-next-line no-unused-vars
  public constructor(private readonly cdr: ChangeDetectorRef) {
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

  public selectUser(user: User): void {
    this.selectedUser = user;
  }

  public onActionClick(event: Event, user: User): void {
    event.stopPropagation();
    console.warn('Action clicked for user:', user.name);
  }

  public toggleUserModal(userId: number, event: Event): void {
    event.stopPropagation();
    this.openModalUserId = this.openModalUserId === userId ? null : userId;
  }

  public createUser(): void {
    const newUser: Partial<User> = {
      name: `${this.firstName.value} ${this.lastName.value}`,
      email: this.email.value,
      role: this.roleControl.value ?? undefined,
      department: this.departmentControl.value ?? undefined,
      status: 'Active',
    };

    console.warn('Creating new user:', newUser);

    this.showAddUserModal = false;
    this.resetFormControls();
  }

  public resetFormControls(): void {
    this.firstName.reset();
    this.lastName.reset();
    this.email.reset();
    this.roleControl.reset();
    this.departmentControl.reset();
  }

  public editUser(user: User, event: Event): void {
    event.stopPropagation();
    this.userPendingAction = user;
    this.showEditModal = true;
  }

  public toggleUserStatus(user: User, event: Event): void {
    event.stopPropagation();
    this.userPendingAction = user;
    this.confirmationAction = 'toggle-status';
    this.showConfirmationModal = true;
  }

  public deleteUser(user: User, event: Event): void {
    event.stopPropagation();
    this.userPendingAction = user;
    this.confirmationAction = 'delete';
    this.showConfirmationModal = true;
  }

  public saveChages(id: number) {
    console.warn(id);
    this.showEditModal = false;
    this.openModalUserId = null;
  }

  public confirmAction(): void {
    if (!this.userPendingAction || !this.confirmationAction) return;

    if (this.confirmationAction === 'toggle-status') {
      this.userPendingAction.status =
        this.userPendingAction.status === 'Active' ? 'Inactive' : 'Active';
    } else if (this.confirmationAction === 'delete') {
      this.allUsers = this.allUsers.filter((user) => user.id !== this.userPendingAction?.id);
    }

    this.applyFilters();
    this.closeEditModal();
    this.openModalUserId = null;
  }

  public closeEditModal(): void {
    this.showEditModal = false;
    this.confirmationAction = null;
    this.userPendingAction = null;
  }

  public closeConfirmationModal(): void {
    this.showConfirmationModal = false;
    this.confirmationAction = null;
    this.userPendingAction = null;
  }

  public onSortSelected(sortId: string): void {
    this.currentSort = this.currentSort === sortId ? null : sortId;
    this.currentPage = 1;
    this.applyFilters();
  }

  public goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePaginatedUsers();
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
    let result = [...this.allUsers];

    const search = this.searchTerm.value?.trim();
    if (search) {
      result = filterUsersBySearchTerm(result, search);
    }

    if (this.currentSort) {
      result = sortUsersByCriteria(result, this.currentSort);
    }

    this.filteredUsers = result;
    this.totalItems = result.length;
    this.totalPages = Math.ceil(this.totalItems / this.itemsPerPage);

    if (this.currentPage > this.totalPages && this.totalPages > 0) {
      this.currentPage = this.totalPages;
    }

    this.updatePaginatedUsers();
    this.updateVisiblePages();
    this.cdr.markForCheck();
  }

  private updatePaginatedUsers(): void {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedUsers = this.filteredUsers.slice(startIndex, endIndex);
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
