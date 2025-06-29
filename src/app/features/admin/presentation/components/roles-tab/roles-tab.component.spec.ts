import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RolesTabComponent } from './roles-tab.component';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { RoleService } from '@core/services/roles/roles.service';
import { ToastService } from '@core/services/toast/toast.service';
import { Role, RolesResponse } from '@shared/models';
import { of, throwError } from 'rxjs';
import { toastNotifications } from '@shared/constants/toast';

describe('RolesTabComponent', () => {
  let component: RolesTabComponent;
  let fixture: ComponentFixture<RolesTabComponent>;
  let roleServiceMock: Partial<RoleService>;
  let toastServiceMock: Partial<ToastService>;

  const mockRole: Role = {
    id: 1,
    name: 'Admin',
    status: 'Active',
    permissions: [],
  };

  beforeEach(async () => {
    roleServiceMock = {
      getRoles: jest.fn().mockReturnValue(of({ message: 'ok', data: [mockRole] } as RolesResponse)),
      getPermissions: jest
        .fn()
        .mockReturnValue(of({ success: true, message: 'ok', data: [{ id: 1, name: 'PERM' }] })),
      createRole: jest
        .fn()
        .mockReturnValue(of({ message: 'Role created', data: [mockRole] } as RolesResponse)),
      updateRole: jest
        .fn()
        .mockReturnValue(of({ message: 'Role updated', data: [mockRole] } as RolesResponse)),
      updateRoleStatus: jest
        .fn()
        .mockReturnValue(of({ message: 'Status updated', data: [mockRole] } as RolesResponse)),
      deleteRole: jest
        .fn()
        .mockReturnValue(of({ message: 'Role deleted', data: [] } as RolesResponse)),
    };

    toastServiceMock = {
      show: jest.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, RolesTabComponent, HttpClientTestingModule],
      providers: [
        { provide: RoleService, useValue: roleServiceMock },
        { provide: ToastService, useValue: toastServiceMock },
      ],
      schemas: [NO_ERRORS_SCHEMA], // Avoid rendering child components
    }).compileComponents();

    fixture = TestBed.createComponent(RolesTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy(); // Clean up to prevent memory leaks
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(component.allRoles()).toEqual([mockRole]);
    expect(component.searchTerm.value).toBe('');
    expect(component.currentSort).toBeNull();
    expect(component.openModalRoleId).toBeNull();
    expect(component.selectedRole).toBeNull();
    expect(component.actionsModalOpen).toBe(false);
    expect(component.showRoleModal).toBe(false);
    expect(component.showConfirmationModal).toBe(false);
    expect(component.isEditMode).toBe(false);
    expect(component.rolePendingAction).toBeNull();
  });

  it('should fetch roles and permissions on init', () => {
    const fetchRolesSpy = jest.spyOn(component, 'fetchRoles');
    const fetchPermissionsSpy = jest.spyOn(component, 'fetchPermissions');
    component.ngOnInit();
    expect(fetchRolesSpy).toHaveBeenCalled();
    expect(fetchPermissionsSpy).toHaveBeenCalled();
    expect(component.allRoles()).toEqual([mockRole]);
    expect(component.permissions).toEqual([{ id: 1, name: 'PERM' }]);
  });

  it('should handle error when fetching roles without updating state or showing toast', () => {
    component.allRoles.set([]);
    jest
      .spyOn(roleServiceMock, 'getRoles')
      .mockReturnValue(throwError(() => new Error('Fetch failed')));
    component.fetchRoles();
    expect(roleServiceMock.getRoles).toHaveBeenCalled();
    expect(component.allRoles()).toEqual([]);
    expect(toastServiceMock.show).not.toHaveBeenCalled();
  });

  it('should handle error when fetching permissions without updating state or showing toast', () => {
    component.permissions = [];
    jest
      .spyOn(roleServiceMock, 'getPermissions')
      .mockReturnValue(throwError(() => new Error('Fetch failed')));
    component.fetchPermissions();
    expect(roleServiceMock.getPermissions).toHaveBeenCalled();
    expect(component.permissions).toEqual([]);
    expect(toastServiceMock.show).not.toHaveBeenCalled();
  });

  it('should toggle actions modal', () => {
    component.actionsToggle();
    expect(component.actionsModalOpen).toBe(true);
    component.actionsToggle();
    expect(component.actionsModalOpen).toBe(false);
  });

  it('should select a role', () => {
    component.selectRole(mockRole);
    expect(component.selectedRole).toEqual(mockRole);
  });

  it('should toggle role modal', () => {
    const event = { stopPropagation: jest.fn() } as unknown as Event;
    component.toggleRoleModal(1, event);
    expect(component.openModalRoleId).toBe(1);
    expect(event.stopPropagation).toHaveBeenCalled();
    component.toggleRoleModal(1, event);
    expect(component.openModalRoleId).toBeNull();
  });

  it('should open add role modal', () => {
    component.openAddRoleModal();
    expect(component.isEditMode).toBe(false);
    expect(component.rolePendingAction).toBeNull();
    expect(component.showRoleModal).toBe(true);
  });

  it('should open edit role modal', () => {
    const event = { stopPropagation: jest.fn() } as unknown as Event;
    component.editRole(mockRole, event);
    expect(component.isEditMode).toBe(true);
    expect(component.rolePendingAction).toEqual(mockRole);
    expect(component.showRoleModal).toBe(true);
    expect(event.stopPropagation).toHaveBeenCalled();
  });

  it('should toggle role status and open confirmation modal', () => {
    const event = { stopPropagation: jest.fn() } as unknown as Event;
    component.toggleRoleStatus(mockRole, event);
    expect(component.rolePendingAction).toEqual(mockRole);
    expect(component.confirmationAction).toBe('toggle-status');
    expect(component.showConfirmationModal).toBe(true);
    expect(event.stopPropagation).toHaveBeenCalled();
  });

  it('should delete role and open confirmation modal', () => {
    const event = { stopPropagation: jest.fn() } as unknown as Event;
    component.deleteRole(mockRole, event);
    expect(component.rolePendingAction).toEqual(mockRole);
    expect(component.confirmationAction).toBe('delete');
    expect(component.showConfirmationModal).toBe(true);
    expect(event.stopPropagation).toHaveBeenCalled();
  });

  it('should close role modal and reset state', () => {
    component.showRoleModal = true;
    component.rolePendingAction = mockRole;
    component.closeRoleModal();
    expect(component.showRoleModal).toBe(false);
    expect(component.rolePendingAction).toBeNull();
  });

  it('should close confirmation modal and reset state', () => {
    component.showConfirmationModal = true;
    component.confirmationAction = 'delete';
    component.rolePendingAction = mockRole;
    component.closeConfirmationModal();
    expect(component.showConfirmationModal).toBe(false);
    expect(component.confirmationAction).toBeNull();
    expect(component.rolePendingAction).toBeNull();
  });

  it('should create role and close modal on success', () => {
    const newRole: Role = { id: 2, name: 'User', status: 'Active', permissions: [] };
    component.showRoleModal = true;
    component.createRole(newRole);
    expect(roleServiceMock.createRole).toHaveBeenCalledWith(newRole);
    expect(toastServiceMock.show).toHaveBeenCalledWith(
      toastNotifications.operations.create,
      toastNotifications.status.success,
      'Role created',
    );
    expect(component.showRoleModal).toBe(false);
  });

  it('should handle error when creating role', () => {
    jest
      .spyOn(roleServiceMock, 'createRole')
      .mockReturnValue(throwError(() => new Error('Create failed')));
    const newRole: Role = { id: 2, name: 'User', status: 'Active', permissions: [] };
    component.showRoleModal = true;
    component.createRole(newRole);
    expect(toastServiceMock.show).toHaveBeenCalledWith(
      toastNotifications.faildOperations.create,
      toastNotifications.status.error,
      toastNotifications.messages.retry,
    );
    expect(component.showRoleModal).toBe(true); // Modal stays open on error
  });

  it('should update role and close modal on success', () => {
    const updatedRole: Role = { id: 1, name: 'Updated Admin', status: 'Active', permissions: [] };
    component.showRoleModal = true;
    component.allRoles.set([mockRole]);
    component.updateRole(1, updatedRole);
    expect(roleServiceMock.updateRole).toHaveBeenCalledWith({ id: 1, roleData: updatedRole });
    expect(toastServiceMock.show).toHaveBeenCalledWith(
      toastNotifications.operations.update,
      toastNotifications.status.success,
      'Role updated',
    );
    expect(component.showRoleModal).toBe(false);
  });

  it('should handle error when updating role', () => {
    jest
      .spyOn(roleServiceMock, 'updateRole')
      .mockReturnValue(throwError(() => new Error('Update failed')));
    const updatedRole: Role = { id: 1, name: 'Updated Admin', status: 'Active', permissions: [] };
    component.showRoleModal = true;
    component.updateRole(1, updatedRole);
    expect(toastServiceMock.show).toHaveBeenCalledWith(
      toastNotifications.faildOperations.update,
      toastNotifications.status.error,
      toastNotifications.messages.retry,
    );
    expect(component.showRoleModal).toBe(true); // Modal stays open on error
  });

  it('should update role status and refresh roles', () => {
    const role: Role = { id: 1, name: 'Admin', status: 'Active', permissions: [] };
    component.rolePendingAction = role;
    component.updateRoleStatus(1);
    expect(roleServiceMock.updateRoleStatus).toHaveBeenCalledWith(1);
    expect(toastServiceMock.show).toHaveBeenCalledWith(
      toastNotifications.operations.update,
      toastNotifications.status.success,
      'Status updated',
    );
    expect(role.status).toBe('Inactive'); // Toggles from Active to Inactive
    expect(roleServiceMock.getRoles).toHaveBeenCalled();
    expect(component.showRoleModal).toBe(false);
  });

  it('should handle error when updating role status', () => {
    jest
      .spyOn(roleServiceMock, 'updateRoleStatus')
      .mockReturnValue(throwError(() => new Error('Update failed')));
    component.rolePendingAction = mockRole;
    component.updateRoleStatus(1);
    expect(toastServiceMock.show).toHaveBeenCalledWith(
      toastNotifications.faildOperations.update,
      toastNotifications.status.error,
      toastNotifications.messages.retry,
    );
    expect(component.showRoleModal).toBe(false);
  });

  it('should delete role and refresh roles', () => {
    component.allRoles.set([mockRole]);
    component.rolePendingAction = mockRole;
    component['confirmDeleteRole'](1);
    expect(roleServiceMock.deleteRole).toHaveBeenCalledWith(1);
    expect(toastServiceMock.show).toHaveBeenCalledWith(
      toastNotifications.operations.update,
      toastNotifications.status.success,
      'Role deleted',
    );
    expect(component.openModalRoleId).toBeNull();
  });

  it('should handle error when deleting role', () => {
    jest
      .spyOn(roleServiceMock, 'deleteRole')
      .mockReturnValue(throwError(() => new Error('Delete failed')));
    component.allRoles.set([mockRole]);
    component['confirmDeleteRole'](1);
    expect(toastServiceMock.show).toHaveBeenCalledWith(
      toastNotifications.faildOperations.update,
      toastNotifications.status.error,
      expect.any(String),
    );
    expect(component.openModalRoleId).toBeNull();
  });

  it('should handle modal action for create', () => {
    const newRole: Role = { id: 2, name: 'User', status: 'Active', permissions: [] };
    const createRoleSpy = jest.spyOn(component, 'createRole');
    component.modalAction({ data: newRole, action: 'CREATE' });
    expect(createRoleSpy).toHaveBeenCalledWith(newRole);
  });

  it('should handle modal action for update', () => {
    const updatedRole: Role = { id: 1, name: 'Updated Admin', status: 'Active', permissions: [] };
    const updateRoleSpy = jest.spyOn(component, 'updateRole');
    component.modalAction({ id: 1, data: updatedRole, action: 'UPDATE' });
    expect(updateRoleSpy).toHaveBeenCalledWith(1, updatedRole);
  });

  it('should confirm action for toggle status', () => {
    const role: Role = { id: 1, name: 'Admin', status: 'Active', permissions: [] };
    component.allRoles.set([role]);
    component.rolePendingAction = role;
    component.confirmationAction = 'toggle-status';
    const updateRoleStatusSpy = jest.spyOn(component, 'updateRoleStatus');
    component.confirmAction();
    expect(updateRoleStatusSpy).toHaveBeenCalledWith(1);
  });

  it('should not confirm action when rolePendingAction is null', () => {
    component.rolePendingAction = null;
    component.confirmationAction = 'toggle-status';
    component.confirmAction();
    expect(roleServiceMock.updateRoleStatus).not.toHaveBeenCalled();
    expect(roleServiceMock.deleteRole).not.toHaveBeenCalled();
  });

  it('should not confirm action when confirmationAction is null', () => {
    component.rolePendingAction = mockRole;
    component.confirmationAction = null;
    component.confirmAction();
    expect(roleServiceMock.updateRoleStatus).not.toHaveBeenCalled();
    expect(roleServiceMock.deleteRole).not.toHaveBeenCalled();
  });

  it('should handle empty role list', () => {
    jest
      .spyOn(roleServiceMock, 'getRoles')
      .mockReturnValue(of({ message: 'ok', data: [] } as RolesResponse));
    component.ngOnInit();
    expect(component.allRoles()).toEqual([]);
  });
});
