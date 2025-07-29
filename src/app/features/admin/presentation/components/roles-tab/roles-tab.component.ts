import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  HostListener,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { FormControl } from '@angular/forms';
import { Permission, Role } from '@shared/models';
import { sortOptions } from '@shared/constants/user';
import { LucideAngularModule, Search, X } from 'lucide-angular';
import { RoleFormModalComponent } from './role-form-modal/role-form-modal.component';
import { RoleService } from '@core/services/roles/roles.service';
import { ToastService } from '@core/services/toast/toast.service';
import { toastNotifications, ToastStatus } from '@shared/constants/toast';
import { formatDate } from '@shared/utils/helpers/dates';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

import {
  LoaderComponent,
  ConfirmModalComponent,
  ButtonComponent,
  InputComponent,
} from '@shared/components';
import { ThemedLoaderComponent } from '@shared/components/themed-loader/themed-loader.component';

@Component({
  selector: 'app-roles-tab',
  templateUrl: './roles-tab.component.html',
  imports: [
    CommonModule,
    InputComponent,
    ButtonComponent,
    LucideAngularModule,
    RoleFormModalComponent,
    LoaderComponent,
    ConfirmModalComponent,
    ThemedLoaderComponent,
  ],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RolesTabComponent implements OnInit {
  private readonly cdr = inject(ChangeDetectorRef);
  public readonly allRoles = signal<Role[]>([]);
  protected readonly options = sortOptions;
  public readonly icons = { Search, X };
  public readonly permissions = signal<Permission[]>([]);
  public readonly rolePermissions = signal<Permission[]>([]);
  private readonly toast = inject(ToastService);
  private readonly roleService = inject(RoleService);
  public searchTerm: FormControl = new FormControl('');
  public readonly searchSignal = signal('');
  public showRoleModal = signal(false);
  public readonly updating = signal(false);
  public readonly loading = signal(false);
  public readonly fetchingPermissions = signal(false);
  protected readonly formatDate = formatDate;
  public readonly currentSort = signal<string | null>(null);
  protected readonly openModalRoleId = signal<number | null>(null);
  protected readonly selectedRole = signal<Role | null>(null);
  protected readonly actionsModalOpen = signal(false);
  protected readonly showConfirmationModal = signal(false);
  protected readonly confirmationAction = signal<'toggle-status' | 'delete' | null>(null);
  protected readonly isEditMode = signal(false);
  protected readonly rolePendingAction = signal<Role | null>(null);

  @HostListener('document:click', ['$event'])
  public onDocumentClick(): void {
    this.openModalRoleId.set(null);
  }

  public actionsToggle(): void {
    this.actionsModalOpen.update((prev) => !prev);
  }
  public resetAllFormControls(): void {
    this.searchTerm.reset('');
    this.searchSignal.set('');
  }

  public clearSearch(): void {
    this.resetAllFormControls();
  }
  public isLastOrSecondToLast(index: number): boolean {
    const displayedUsers = this.allRoles().length;
    return index >= displayedUsers - 2;
  }

  public selectRole(role: Role): void {
    this.selectedRole.set(role);
  }

  public toggleRoleModal(roleId: number, event: Event): void {
    event.stopPropagation();
    if (this.openModalRoleId() === roleId) this.openModalRoleId.set(null);
    else this.openModalRoleId.set(roleId);
  }

  public openAddRoleModal(): void {
    this.isEditMode.set(false);
    this.rolePendingAction.set(null);
    this.showRoleModal.set(true);
  }

  public editRole(role: Role, event: Event): void {
    event.stopPropagation();
    this.isEditMode.set(true);
    this.rolePendingAction.set(role);
    this.fetchRolePermissions(role.id!);
  }

  public toggleRoleStatus(role: Role, event: Event): void {
    event.stopPropagation();
    this.rolePendingAction.set(role);
    this.confirmationAction.set('toggle-status');
    this.showConfirmationModal.set(true);
  }

  public deleteRole(role: Role, event: Event): void {
    event.stopPropagation();
    this.rolePendingAction.set(role);
    this.confirmationAction.set('delete');
    this.showConfirmationModal.set(true);
  }

  public modalAction(event: { id?: number; data: Role; action: 'CREATE' | 'UPDATE' }): void {
    if (event.action === 'CREATE') {
      this.createRole(event.data);
    } else if (event.action === 'UPDATE' && event.id) {
      this.updateRole(event.id, event.data);
    }
  }

  public readonly filteredRoles = computed(() => {
    const term = this.searchSignal().toLowerCase();
    return this.allRoles().filter(
      (role) =>
        role.name.toLowerCase().includes(term) || role.description?.toLowerCase().includes(term),
    );
  });

  public createRole(roleData: Role): void {
    this.updating.set(true);
    this.roleService.createRole(roleData).subscribe({
      next: () => {
        this.showRoleModal.set(false);
        this.toast.show(
          toastNotifications.operations.create,
          toastNotifications.status.success as ToastStatus,
          toastNotifications.operations.create,
        );
        this.fetchRoles();

        this.updating.set(false);
      },
      error: (error) => {
        this.toast.show(
          toastNotifications.faildOperations.create,
          toastNotifications.status.error as ToastStatus,
          error.error?.message || toastNotifications.messages.retry,
        );
        this.updating.set(false);
      },
    });
  }

  public updateRole(id: number, roleData: Role): void {
    this.updating.set(true);
    this.roleService.updateRole({ id, roleData }).subscribe({
      next: (response) => {
        this.showRoleModal.set(false);
        this.toast.show(
          toastNotifications.operations.update,
          toastNotifications.status.success as ToastStatus,
          response.message,
        );

        this.rolePermissions.set(response.data.permissions);
        this.cdr.detectChanges();

        this.updating.set(false);
      },
      error: (error) => {
        this.toast.show(
          toastNotifications.faildOperations.update,
          toastNotifications.status.error as ToastStatus,
          error.error?.message || toastNotifications.messages.retry,
        );
        this.updating.set(false);
      },
    });
  }
  public updateRoleStatus(id: number): void {
    this.updating.set(true);
    this.roleService.updateRoleStatus(id).subscribe({
      next: () => {
        this.toast.show(
          toastNotifications.operations.update,
          toastNotifications.status.success as ToastStatus,
          toastNotifications.operations.update,
        );
        if (!this.rolePendingAction()) return;
        this.rolePendingAction.update((prev) => {
          if (!prev) return prev;
          return {
            ...prev,
            active: !prev.active,
            name: prev.name,
          };
        });
        this.fetchRoles();
        this.closeRoleModal();
        this.updating.set(false);
      },
      error: (error) => {
        this.toast.show(
          toastNotifications.faildOperations.update,
          toastNotifications.status.error as ToastStatus,
          error.error?.message || toastNotifications.messages.retry,
        );
        this.closeRoleModal();
        this.updating.set(false);
      },
    });
  }

  private confirmDeleteRole(id: number): void {
    this.updating.set(true);
    this.roleService.deleteRole(id).subscribe({
      next: () => {
        this.openModalRoleId.set(null);
        this.toast.show(
          toastNotifications.operations.delete,
          toastNotifications.status.success as ToastStatus,
          toastNotifications.operations.delete,
        );
        this.updating.set(false);
        this.closeConfirmationModal();
        this.fetchRoles();
      },
      error: () => {
        this.toast.show(
          toastNotifications.faildOperations.update,
          toastNotifications.status.error as ToastStatus,
          toastNotifications.messages.retry,
        );
        this.updating.set(false);
      },
    });
  }

  public closeRoleModal(): void {
    this.showRoleModal.set(false);
    this.rolePendingAction.set(null);
    this.updating.set(false);
    this.resetAllFormControls();
  }

  public confirmAction(): void {
    if (!this.rolePendingAction() || !this.confirmationAction()) return;

    if (this.confirmationAction() === 'toggle-status')
      this.updateRoleStatus(this.rolePendingAction()!.id!);
    else if (this.confirmationAction() === 'delete')
      this.confirmDeleteRole(this.rolePendingAction()!.id!);
  }

  public closeConfirmationModal(): void {
    this.showConfirmationModal.set(false);
    this.confirmationAction.set(null);
    this.rolePendingAction.set(null);
    this.loading.set(false);
    this.updating.set(false);
  }

  public fetchPermissions(): void {
    this.fetchingPermissions.set(true);
    this.roleService.getPermissions().subscribe({
      next: (response) => {
        this.permissions.set(response.data);
        this.fetchingPermissions.set(false);
      },
      error: () => {
        this.fetchingPermissions.set(false);
        this.toast.show(
          toastNotifications.faildOperations.fetch,
          toastNotifications.status.error as ToastStatus,
          toastNotifications.messages.retry,
        );
      },
    });
  }

  public fetchRolePermissions(id: number): void {
    this.roleService.getRolePermissions(id).subscribe({
      next: (response) => this.rolePermissions.set(response.data.permissions),
      complete: () => this.showRoleModal.set(true),
      error: () => {
        this.toast.show(
          toastNotifications.faildOperations.fetch,
          toastNotifications.status.error as ToastStatus,
          toastNotifications.messages.retry,
        );
      },
    });
  }

  public fetchRoles(): void {
    this.loading.set(true);
    this.roleService.getRoles().subscribe({
      next: (response) => {
        this.allRoles.set(response.data);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.toast.show(
          toastNotifications.faildOperations.fetch,
          toastNotifications.status.error as ToastStatus,
          toastNotifications.messages.retry,
        );
      },
    });
  }

  ngOnInit(): void {
    this.fetchPermissions();
    this.fetchRoles();

    this.searchTerm.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((value) => {
        this.searchSignal.set(value ?? '');
      });
  }
}
