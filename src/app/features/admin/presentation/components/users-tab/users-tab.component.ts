/* eslint-disable no-unused-vars */
import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnInit,
  inject,
  signal,
  computed,
} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ButtonDropdownComponent } from '../button-dropdown/button-dropdown.component';
import { InputComponent } from '@shared/components/input/input.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { DropdownItem, Role, User } from '@shared/models';
import { UserRole } from '@shared/models/userRoles';
import { sortOptions } from '@shared/constants/user';
import { LucideAngularModule, Search, X } from 'lucide-angular';
import { SelectInputComponent } from '@shared/components/select-input/select-input.component';
import { UserService } from '@core/services/user/user.service';
import { ModalComponent } from '@shared/components';
import { ToastService } from '@core/services/toast/toast.service';
import { ToastStatus, toastNotifications } from '@shared/constants/toast';
import { RoleService } from '@core/services/roles/roles.service';
import { PaginationComponent } from '@shared/components/pagination/pagination.component';
import { checkFieldErrors } from '@shared/utils/helpers/errorHandlers';
import { formatWord } from '@shared/utils/helpers/formatting';
import { LoaderComponent } from '@shared/components/loader/loader.component';

@Component({
  selector: 'app-users-tab',
  templateUrl: './users-tab.component.html',
  imports: [
    CommonModule,
    ButtonDropdownComponent,
    InputComponent,
    ButtonComponent,
    LucideAngularModule,
    SelectInputComponent,
    ModalComponent,
    PaginationComponent,
    LoaderComponent,
  ],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersTabComponent implements OnInit {
  public allUsers = signal<User[]>([]);
  public loading = signal<boolean>(false);
  public fetching = signal<boolean>(false);

  public formatWord = formatWord;
  protected options = sortOptions;
  public checkFieldErrors = checkFieldErrors;
  private roles = signal<Role[]>([]);
  public userForm!: FormGroup;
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
  public currentPage = signal(1);

  public currentSort: string | boolean = true;
  public openModalUserId: number | null = null;
  public selectedUser: User | null = null;
  public actionsModalOpen = false;
  public showAddUserModal = false;
  public showConfirmationModal = false;
  public showEditModal = false;
  public roleControl = new FormControl();
  public confirmationAction: 'toggle-status' | 'delete' | null = null;
  public userPendingAction: User | null = null;

  public itemsPerPage = 12;

  public constructor(
    private readonly cdr: ChangeDetectorRef,
    private userService: UserService,
    private roleService: RoleService,
  ) {
    this.searchTerm.valueChanges.subscribe(() => {
      this.currentPage.set(1);
    });

    this.roleControl.valueChanges.subscribe((selectedRoleId) => {
      if (selectedRoleId) {
        const selectedRole = this.roles().find((role) => role.id === selectedRoleId);
        if (selectedRole && selectedRole.name.toLowerCase() === UserRole.Admin) {
          this.department.setValue('N/A');
        }
      }
    });
  }

  public readonly pageItems = computed(() => {
    const start = (this.currentPage() - 1) * 12;
    const end = this.currentPage() * 12;
    return this.allUsers().slice(start, end);
  });

  initializeForm(user?: User): void {
    this.userForm = new FormGroup({
      firstName: new FormControl(user?.firstName ?? '', Validators.required),
      lastName: new FormControl(user?.lastName ?? '', Validators.required),
      email: new FormControl(user?.email ?? '', [Validators.required, Validators.email]),
      role: new FormControl(user?.roles[0].id ?? ''),
      department: new FormControl(user?.department ?? ''),
    });
    if (user?.roles[0]) {
      this.roleControl.setValue(user.roles[0].id);
    }
  }

  get firstName() {
    return this.userForm.get('firstName') as FormControl;
  }

  get lastName() {
    return this.userForm.get('lastName') as FormControl;
  }

  get email() {
    return this.userForm.get('email') as FormControl;
  }

  get role() {
    return this.userForm.get('role') as FormControl;
  }

  get department() {
    return this.userForm.get('department') as FormControl;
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

  public isLastOrSecondToLast(index: number): boolean {
    const displayedUsers = this.getDisplayedUsers().length;
    return index >= displayedUsers - 2;
  }

  public getDisplayedUsers(): User[] {
    const start = (this.currentPage() - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.allUsers().slice(start, end);
  }

  public handleUserSave(): void {
    this.loading.set(true);
    if (this.userForm.invalid) {
      this.toast.show(
        toastNotifications.faildOperations.create,
        toastNotifications.status.error as ToastStatus,
        'Please fill in all required fields correctly.',
      );
      this.loading.set(false);

      return;
    }

    const formValues = this.userForm.value;
    const newUser: Partial<User> = {
      ...(formValues.firstName && { firstName: formValues.firstName }),
      ...(formValues.lastName && { lastName: formValues.lastName }),
      ...(formValues.email && { email: formValues.email }),
      ...(this.roleControl.value && { roles: [this.roleControl.value] }),
      ...(formValues.department && { department: formValues.department }),
    };

    if (this.showEditModal && this.userPendingAction) {
      this.userService.updateUser(this.userPendingAction.id!, newUser as User).subscribe({
        next: (response) => {
          this.showEditModal = false;
          this.userPendingAction = null;
          this.resetFormControls();
          this.getUsers();
          this.toast.show(
            toastNotifications.operations.update,
            toastNotifications.status.success as ToastStatus,
            response.message,
          );
          this.loading.set(false);
        },
        error: () => {
          this.toast.show(
            toastNotifications.faildOperations.update,
            toastNotifications.status.error as ToastStatus,
            toastNotifications.messages.retry,
          );
          this.loading.set(false);
        },
      });
    } else {
      const userData: User = {
        firstName: formValues.firstName,
        lastName: formValues.lastName,
        email: formValues.email,
        roles: this.roleControl.value ? [this.roleControl.value] : [],
        department: formValues.department ?? '',
      };

      this.userService.createUser(userData).subscribe({
        next: (response) => {
          this.showAddUserModal = false;
          this.resetFormControls();
          this.getUsers();
          this.toast.show(
            toastNotifications.operations.create,
            toastNotifications.status.success as ToastStatus,
            response.message,
          );
          this.loading.set(false);
        },
        error: () => {
          this.toast.show(
            toastNotifications.faildOperations.create,
            toastNotifications.status.error as ToastStatus,
            toastNotifications.messages.retry,
          );
          this.loading.set(false);
        },
      });
    }
  }

  public resetFormControls(): void {
    if (this.userForm) {
      this.userForm.reset();
      this.roleControl.reset();
    }
  }

  public editUser(user: User, event: Event): void {
    event.stopPropagation();
    this.userPendingAction = user;
    this.showEditModal = true;
    this.initializeForm(user);
  }

  public toggleUserAction(user: User, event: Event, action: 'toggle-status' | 'delete'): void {
    event.stopPropagation();
    this.userPendingAction = user;
    this.confirmationAction = action;
    this.showConfirmationModal = true;
  }

  public deleteUser(user: User): void {
    this.loading.set(true);

    this.userService.deleteUser(user.id as number).subscribe({
      next: (response) => {
        this.getUsers();
        this.toast.show(
          toastNotifications.operations.delete,
          toastNotifications.status.success as ToastStatus,
          response.message,
        );
        this.allUsers.set(this.allUsers().filter((user) => user.id !== this.userPendingAction?.id));
        this.closeCreateUpdateModal();
        this.loading.set(false);
      },
      error: () => {
        this.toast.show(
          toastNotifications.faildOperations.delete,
          toastNotifications.status.error as ToastStatus,
          toastNotifications.messages.retry,
        );
        this.loading.set(false);
      },
    });
  }

  public updateUserStatus(user: User): void {
    this.loading.set(true);

    this.userService.toggleStatus(user.id as number).subscribe({
      next: () => {
        this.getUsers();
        this.toast.show(
          toastNotifications.operations.update,
          toastNotifications.status.success as ToastStatus,
          toastNotifications.operations.update,
        );
        this.closeCreateUpdateModal();
        this.loading.set(false);
        if (this.userPendingAction) {
          this.userPendingAction.active = !this.userPendingAction.active || false;
        }
      },
      error: () => {
        this.toast.show(
          toastNotifications.faildOperations.update,
          toastNotifications.status.error as ToastStatus,
          toastNotifications.messages.retry,
        );
        this.loading.set(false);
      },
    });
  }

  public confirmAction(): void {
    if (!this.userPendingAction || !this.confirmationAction) return;

    if (this.confirmationAction === 'toggle-status') {
      this.updateUserStatus(this.userPendingAction);
      this.getUsers();
    } else if (this.confirmationAction === 'delete') {
      this.deleteUser(this.userPendingAction);
    }
  }

  public closeCreateUpdateModal(): void {
    this.showEditModal = false;
    this.showAddUserModal = false;
    this.confirmationAction = null;
    this.userPendingAction = null;
    this.openModalUserId = null;
    this.showConfirmationModal = false;
    this.resetFormControls();
    this.loading.set(false);
  }

  public closeConfirmationModal(): void {
    this.showConfirmationModal = false;
    this.confirmationAction = null;
    this.userPendingAction = null;
    this.loading.set(false);
  }

  public onSortSelected(name: string, type: string | boolean): void {
    this.currentPage.set(1);
    const sortParams = [];
    if (name === 'id' || type === 'id') {
      sortParams.push('id');
    } else if (name === 'role') {
      sortParams.push('role');
    } else if (name === 'idAndRole') {
      sortParams.push('id', 'role');
    }
    this.getUsers(sortParams);
  }

  getUsers(sortParams?: string[]): void {
    this.loading.set(true);
    this.fetching.set(true);
    this.userService.getUsers(sortParams).subscribe({
      next: (response) => {
        this.allUsers.set(response.content);
        this.loading.set(false);
        this.fetching.set(false);
      },
      error: () => {
        this.toast.show(
          toastNotifications.faildOperations.fetch,
          toastNotifications.status.error as ToastStatus,
          toastNotifications.messages.retry,
        );
        this.loading.set(false);
        this.fetching.set(false);
      },
    });
  }

  fetchRoles(): void {
    this.roleService.getRoles().subscribe({
      next: (response) => {
        this.roles.set(response.data);
      },
      error: (error) => {
        return error;
      },
    });
  }

  ngOnInit(): void {
    this.getUsers();
    this.fetchRoles();
    this.initializeForm();
  }
}
