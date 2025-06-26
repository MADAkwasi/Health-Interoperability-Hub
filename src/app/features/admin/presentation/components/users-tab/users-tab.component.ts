/* eslint-disable no-unused-vars */
import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  effect,
  OnInit,
  inject,
  signal,
  computed,
} from '@angular/core';
import { FormControl } from '@angular/forms';
import { ButtonDropdownComponent } from '../button-dropdown/button-dropdown.component';
import { InputComponent } from '@shared/components/input/input.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { DropdownItem, Role, User } from '@shared/models';
import { sortOptions } from '@shared/constants/user';
import { LucideAngularModule, Search, X } from 'lucide-angular';
import { SelectInputComponent } from '@shared/components/select-input/select-input.component';
import { HttpClientModule } from '@angular/common/http';
import { UserService } from '@core/services/user/user.service';
import { ModalComponent } from '@shared/components';
import { ToastService } from '@core/services/toast/toast.service';
import { ToastStatus, toastNotifications } from '@shared/constants/toast';
import { RoleService } from '@core/services/roles/roles.service';
import { PaginationComponent } from '@shared/components/pagination/pagination.component';

@Component({
  selector: 'app-users-tab',
  templateUrl: './users-tab.component.html',
  imports: [
    CommonModule,
    ButtonDropdownComponent,
    InputComponent,
    ButtonComponent,
    HttpClientModule,
    LucideAngularModule,
    SelectInputComponent,
    ModalComponent,
    PaginationComponent,
  ],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersTabComponent implements OnInit {
  public allUsers = signal<User[]>([]);
  protected options = sortOptions;
  private roles = signal<Role[]>([]);

  public allRoles = computed(() => {
    return this.roles().map(
      (role) =>
        ({
          id: role.id,
          label: role.name,
        }) as unknown as DropdownItem,
    );
  });

  public icons = { Search, X };
  public toast = inject(ToastService);
  public searchTerm: FormControl = new FormControl('');
  public firstName: FormControl = new FormControl('');
  public lastName: FormControl = new FormControl('');
  public email: FormControl = new FormControl('');

  public currentSort: string | boolean = true;
  public openModalUserId: number | null = null;
  public selectedUser: User | null = null;
  public actionsModalOpen = false;
  public showAddUserModal = false;
  public showConfirmationModal = false;
  public showEditModal = false;
  public roleControl = new FormControl();
  public departmentControl = new FormControl('');
  public confirmationAction: 'toggle-status' | 'delete' | null = null;
  public userPendingAction: User | null = null;

  public currentPage = 1;
  public itemsPerPage = 8;
  public totalItems = 0;
  public totalPages = 0;
  public visiblePages: number[] = [];

  public constructor(
    private readonly cdr: ChangeDetectorRef,
    private userService: UserService,
    private roleService: RoleService,
  ) {
    effect(() => {
      return;
    });

    this.searchTerm.valueChanges.subscribe(() => {
      this.currentPage = 1;
    });
  }

  public actionsToggle(): void {
    this.actionsModalOpen = !this.actionsModalOpen;
  }

  public selectUser(user: User): void {
    this.selectedUser = user;
  }

  public toggleUserModal(userId: number, event: Event): void {
    event.stopPropagation();
    this.openModalUserId = this.openModalUserId === userId ? null : userId;
  }

  public handleUserSave(): void {
    const newUser: User = {
      firstName: this.firstName.value,
      lastName: this.lastName.value,
      email: this.email.value,
      roles: this.roleControl.value ? [this.roleControl.value] : [],
      department: this.departmentControl.value || '',
    };

    if (this.showEditModal && this.userPendingAction) {
      this.userService.updateUser(this.userPendingAction.id!, newUser).subscribe({
        next: (response) => {
          this.showEditModal = false;
          this.resetFormControls();

          this.getUsers();
          this.toast.show(
            toastNotifications.operations.update,
            toastNotifications.status.success as ToastStatus,
            response.message,
          );
        },
        error: (error) => {
          this.toast.show(
            toastNotifications.operations.update,
            toastNotifications.status.error as ToastStatus,
            error.message,
          );
        },
      });
    } else {
      this.userService.createUser(newUser).subscribe({
        next: (response) => {
          this.showAddUserModal = false;
          this.resetFormControls();

          this.getUsers();
          this.toast.show(
            toastNotifications.operations.create,
            toastNotifications.status.success as ToastStatus,
            response.message,
          );
        },
        error: (error) => {
          console.error(newUser);

          this.toast.show(
            toastNotifications.operations.create,
            toastNotifications.status.error as ToastStatus,
            error.message,
          );
        },
      });
    }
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
    this.userService.deleteUser(user.id as number).subscribe({
      next: (response) => {
        this.getUsers();
        this.toast.show(
          toastNotifications.operations.delete,
          toastNotifications.status.success as ToastStatus,
          response.message,
        );
      },
      error: (error) => {
        console.error(error);
        this.toast.show(
          toastNotifications.operations.delete,
          toastNotifications.status.error as ToastStatus,
          error.message,
        );
      },
    });
  }

  public confirmAction(): void {
    if (!this.userPendingAction || !this.confirmationAction) return;

    if (this.confirmationAction === 'toggle-status') {
      this.userPendingAction.active = this.userPendingAction.active === true ? false : true;
    } else if (this.confirmationAction === 'delete') {
      this.allUsers.set(this.allUsers().filter((user) => user.id !== this.userPendingAction?.id));
    }

    this.closeCreateUpdateModal();
    this.openModalUserId = null;
  }

  public closeCreateUpdateModal(): void {
    this.showEditModal = false;
    this.showAddUserModal = false;
    this.confirmationAction = null;
    this.userPendingAction = null;
    if (this.showAddUserModal) {
      this.resetFormControls();
    }
  }

  public closeConfirmationModal(): void {
    this.showConfirmationModal = false;
    this.confirmationAction = null;
    this.userPendingAction = null;
  }

  public onSortSelected(sortId: string | boolean): void {
    this.currentSort = this.currentSort === sortId ? false : sortId;
    this.currentPage = 1;
  }

  fetchRoles(): void {
    this.roleService.getRoles().subscribe({
      next: (response) => {
        this.roles.set(response.data);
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

  getUsers() {
    this.userService.getUsers().subscribe({
      next: (response) => {
        this.allUsers.set(response.content);
        console.error(this.allUsers());
        this.toast.show(
          toastNotifications.operations.fetch,
          toastNotifications.status.success as ToastStatus,
          response.message,
        );
      },
      error: (error) => {
        this.toast.show(
          error.error.error,
          toastNotifications.status.error as ToastStatus,
          error.message,
        );
        console.error(error);
      },
    });
  }

  ngOnInit(): void {
    this.getUsers();
    this.fetchRoles();
  }
}
