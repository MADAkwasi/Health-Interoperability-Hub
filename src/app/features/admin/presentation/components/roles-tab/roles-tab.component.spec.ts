import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RolesTabComponent } from './roles-tab.component';
import { ChangeDetectorRef } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { InputComponent } from '@shared/components/input/input.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { LucideAngularModule } from 'lucide-angular';
import { Role, RolesResponse } from '@shared/models';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';

describe('RolesTabComponent', () => {
  let component: RolesTabComponent;
  let fixture: ComponentFixture<RolesTabComponent>;
  let cdr: ChangeDetectorRef;

  const mockRole: Role = {
    id: 1,
    name: 'Admin',
    status: 'Active',
    permissions: [],
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RolesTabComponent,
        ReactiveFormsModule,
        InputComponent,
        ButtonComponent,
        LucideAngularModule,
        HttpClientTestingModule,
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(RolesTabComponent);
    component = fixture.componentInstance;
    cdr = fixture.componentRef.injector.get(ChangeDetectorRef);
    fixture.detectChanges();
    fixture.componentRef.setInput('isEditMode', false);
    component.rolePendingAction = null;
    component.openModalRoleId = null;
    fixture.componentRef.setInput('showRoleModal', false);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle actions modal', () => {
    expect(component.actionsModalOpen).toBeFalsy();
    component.actionsToggle();
    expect(component.actionsModalOpen).toBeTruthy();
    component.actionsToggle();
    expect(component.actionsModalOpen).toBeFalsy();
  });

  it('should select a role', () => {
    component.selectRole(mockRole as Role);
    expect(component.selectedRole).toEqual(mockRole);
  });

  it('should toggle role modal', () => {
    const event = new Event('click');
    component.toggleRoleModal(1, event);
    expect(component.openModalRoleId).toBe(1);
    component.toggleRoleModal(1, event);
    expect(component.openModalRoleId).toBeNull();
  });

  it('should handle role editing', () => {
    const event = new Event('click');
    component.editRole(mockRole as Role, event);
    expect(component.rolePendingAction).toEqual(mockRole);
  });

  it('should handle role status toggle', () => {
    const event = new Event('click');
    component.toggleRoleStatus(mockRole as Role, event);
    expect(component.rolePendingAction).toEqual(mockRole);
    expect(component.confirmationAction).toBe('toggle-status');
    expect(component.showConfirmationModal).toBeTruthy();
  });

  it('should handle role deletion', () => {
    const event = new Event('click');
    component.deleteRole(mockRole as Role, event);
    expect(component.rolePendingAction).toEqual(mockRole);
    expect(component.confirmationAction).toBe('delete');
    expect(component.showConfirmationModal).toBeTruthy();
  });

  it('should confirm action for toggle status', () => {
    const roleWithStatus = { ...mockRole, status: 'Active' } as Role;
    component.allRoles = [roleWithStatus];
    component.rolePendingAction = roleWithStatus;
    component.confirmationAction = 'toggle-status';
    component.confirmAction();
    fixture.detectChanges();
    expect(component.allRoles[0].status).toBe('Inactive');
    expect(component.openModalRoleId).toBeNull();
  });

  it('should confirm action for delete', () => {
    component.rolePendingAction = mockRole as Role;
    component.confirmationAction = 'delete';
    component.allRoles = [mockRole as Role];
    component.confirmAction();
    expect(component.allRoles).not.toContain(mockRole);
    expect(component.openModalRoleId).toBeNull();
  });

  it('should close confirmation modal', () => {
    component.showConfirmationModal = true;
    component.confirmationAction = 'delete';
    component.rolePendingAction = mockRole as Role;
    component.closeConfirmationModal();
    expect(component.showConfirmationModal).toBeFalsy();
    expect(component.confirmationAction).toBeNull();
    expect(component.rolePendingAction).toBeNull();
  });

  it('should handle sort selection', () => {
    component.onSortSelected('name');
    expect(component.currentSort).toBe('name');
    component.onSortSelected('name');
    expect(component.currentSort).toBeNull();
  });

  it('should calculate start and end items correctly', () => {
    component.currentPage = 1;
    component.itemsPerPage = 8;
    component.totalItems = 20;
    expect(component.startItem).toBe(1);
    expect(component.endItem).toBe(8);
  });

  it('should go to next page', () => {
    component.currentPage = 1;
    component.totalPages = 2;
    const goToPageSpy = jest.spyOn(component, 'goToPage');
    component.goToNextPage();
    expect(goToPageSpy).toHaveBeenCalledWith(2);
  });

  it('should not confirm action when rolePendingAction is null', () => {
    component.rolePendingAction = null;
    component.confirmationAction = 'toggle-status';
    const initialRoles = [...component.allRoles];
    component.confirmAction();
    expect(component.allRoles).toEqual(initialRoles);
  });

  it('should not confirm action when confirmationAction is null', () => {
    component.rolePendingAction = mockRole as Role;
    component.confirmationAction = null;
    const initialRoles = [...component.allRoles];
    component.confirmAction();
    expect(component.allRoles).toEqual(initialRoles);
  });

  it('should toggle status from Inactive to Active', () => {
    const roleWithStatus = { ...mockRole, status: 'Inactive' } as Role;
    component.allRoles = [roleWithStatus];
    component.rolePendingAction = roleWithStatus;
    component.confirmationAction = 'toggle-status';
    component.confirmAction();
    fixture.detectChanges();
    expect(component.allRoles[0].status).toBe('Active');
  });

  it('should not go to page when page is less than 1', () => {
    component.totalPages = 3;
    component.goToPage(0);
    expect(component.currentPage).toBe(1);
  });

  it('should not go to page when page is greater than totalPages', () => {
    component.totalPages = 3;
    component.goToPage(4);
    expect(component.currentPage).toBe(1);
  });

  it('should not go to next page when on last page', () => {
    component.currentPage = 3;
    component.totalPages = 3;
    const goToPageSpy = jest.spyOn(component, 'goToPage');
    component.goToNextPage();
    expect(goToPageSpy).not.toHaveBeenCalled();
  });

  it('should apply filters with empty search term', () => {
    component.allRoles = [mockRole as Role];
    component.searchTerm.setValue('');
    fixture.detectChanges();
    expect(component.filteredRoles).toEqual([mockRole]);
  });

  it('should apply filters with search term', () => {
    component.allRoles = [mockRole as Role];
    component.searchTerm.setValue('Admin');
    fixture.detectChanges();
    expect(component.filteredRoles).toEqual([mockRole]);
  });

  it('should apply open role modal', () => {
    component.openAddRoleModal();
    fixture.detectChanges();
    cdr.markForCheck();
    expect(component.isEditMode).toBe(false);
    expect(component.rolePendingAction).toBe(null);
    expect(component.showRoleModal).toBe(true);
  });

  it('should apply edit role', () => {
    const mockEvent = new Event('click');
    component.editRole(mockRole, mockEvent);
    fixture.detectChanges();
    expect(component.isEditMode).toBe(true);
    expect(component.rolePendingAction).toBe(mockRole);
    expect(component.showRoleModal).toBe(true);
  });

  it('should apply role modal', () => {
    const mockEvent = new Event('click');

    component.toggleRoleModal(1, mockEvent);
    fixture.detectChanges();
    expect(component.openModalRoleId).toBe(1);

    component.toggleRoleModal(1, mockEvent);
    fixture.detectChanges();
    expect(component.openModalRoleId).toBeNull();
    component.toggleRoleModal(2, mockEvent);
    fixture.detectChanges();
    expect(component.openModalRoleId).toBe(2);
  });

  it('should apply toggle role status change', () => {
    const mockEvent = new Event('click');
    component.toggleRoleStatus(mockRole, mockEvent);
    fixture.detectChanges();
    expect(component.rolePendingAction).toBe(mockRole);
    expect(component.confirmationAction).toBe('toggle-status');
    expect(component.showConfirmationModal).toBe(true);
  });

  it('should adjust current page when it exceeds total pages', () => {
    component.allRoles = [mockRole as Role];
    component.currentPage = 5;
    component.itemsPerPage = 1;
    component['applyFilters']();
    expect(component.currentPage).toBe(1);
  });

  it('should close the role modal and reset rolePendingAction', () => {
    component.showRoleModal = true;
    component.rolePendingAction = mockRole as Role;
    component.closeRoleModal();
    expect(component.showRoleModal).toBe(false);
    expect(component.rolePendingAction).toBeNull();
  });

  it('should call fetchPermissions and set permissions', () => {
    const permissions = [{ id: 1, name: 'PERM' }];
    const permissionsResponse = { success: true, message: 'ok', data: permissions };
    const getPermissionsSpy = jest
      .spyOn(component['roleService'], 'getPermissions')
      .mockReturnValue(of(permissionsResponse));
    component.fetchPermissions();
    expect(getPermissionsSpy).toHaveBeenCalled();
    expect(component.permissions).toEqual(permissions);
  });

  it('should call fetchRoles and set allRoles', () => {
    const roles = [{ id: 1, name: 'Admin', status: 'Active', permissions: [] }];
    const rolesResponse = { message: 'ok', data: roles } as RolesResponse;
    const getRolesSpy = jest
      .spyOn(component['roleService'], 'getRoles')
      .mockReturnValue(of(rolesResponse));
    component.fetchRoles();
    expect(getRolesSpy).toHaveBeenCalled();
    expect(component.allRoles).toEqual(roles);
  });

  it('should call fetchPermissions and fetchRoles on ngOnInit', () => {
    const fetchPermissionsSpy = jest.spyOn(component, 'fetchPermissions');
    const fetchRolesSpy = jest.spyOn(component, 'fetchRoles');
    component.ngOnInit();
    expect(fetchPermissionsSpy).toHaveBeenCalled();
    expect(fetchRolesSpy).toHaveBeenCalled();
  });

  it('should apply filters and update filteredRoles, totalItems, totalPages, paginatedRole', () => {
    const roles: Role[] = [
      { id: 1, name: 'Admin', status: 'Active', permissions: [] },
      { id: 2, name: 'User', status: 'Inactive', permissions: [] },
    ];
    component.allRoles = roles;
    component.searchTerm.setValue('');
    component.applyFilters();
    expect(component.filteredRoles).toEqual(roles);
    expect(component.totalItems).toBe(2);
    expect(component.totalPages).toBe(1);
    expect(component.paginatedRole.length).toBeGreaterThan(0);
  });

  it('should call createRole and close modal on success', () => {
    const role: Role = { id: 2, name: 'User', status: 'Active', permissions: [] };
    const roles = [{ id: 2, name: 'User', status: 'Active', permissions: [] }];
    const rolesResponse = { message: 'ok', data: roles } as RolesResponse;
    const createRoleSpy = jest
      .spyOn(component['roleService'], 'createRole')
      .mockReturnValue(of(rolesResponse));
    const applyFiltersSpy = jest.spyOn(component, 'applyFilters');
    component.showRoleModal = true;
    component.createRole(role);
    expect(createRoleSpy).toHaveBeenCalledWith(role);
    expect(applyFiltersSpy).toHaveBeenCalled();
    expect(component.showRoleModal).toBe(false);
  });

  it('should call updateRole and close modal on success', () => {
    const role: Role = { id: 2, name: 'User', status: 'Active', permissions: [] };
    const roles = [{ id: 2, name: 'User', status: 'Active', permissions: [] }];
    const rolesResponse = { message: 'ok', data: roles } as RolesResponse;
    const updateRoleSpy = jest
      .spyOn(component['roleService'], 'updateRole')
      .mockReturnValue(of(rolesResponse));
    const applyFiltersSpy = jest.spyOn(component, 'applyFilters');
    component.showRoleModal = true;
    component.allRoles = [role];
    component.updateRole(2, role);
    expect(updateRoleSpy).toHaveBeenCalledWith({ id: 2, roleData: role });
    expect(applyFiltersSpy).toHaveBeenCalled();
    expect(component.showRoleModal).toBe(false);
  });

  it('should call updateRoleStatus and close modal on success', () => {
    const roles = [{ id: 2, name: 'User', status: 'Active', permissions: [] }];
    const rolesResponse = { message: 'ok', data: roles } as RolesResponse;
    const updateRoleStatusSpy = jest
      .spyOn(component['roleService'], 'updateRoleStatus')
      .mockReturnValue(of(rolesResponse));
    const applyFiltersSpy = jest.spyOn(component, 'applyFilters');
    component.openModalRoleId = 2;
    component.updateRoleStatus(2);
    expect(updateRoleStatusSpy).toHaveBeenCalledWith(2);
    expect(applyFiltersSpy).toHaveBeenCalled();
    expect(component.openModalRoleId).toBeNull();
  });

  it('should call confirmDeleteRole and close modal on success', () => {
    const roles = [{ id: 2, name: 'User', status: 'Active', permissions: [] }];
    const rolesResponse = { message: 'ok', data: roles } as RolesResponse;
    const deleteRoleSpy = jest
      .spyOn(component['roleService'], 'deleteRole')
      .mockReturnValue(of(rolesResponse));
    const applyFiltersSpy = jest.spyOn(component, 'applyFilters');
    component.openModalRoleId = 2;
    component['confirmDeleteRole'](2);
    expect(deleteRoleSpy).toHaveBeenCalledWith(2);
    expect(applyFiltersSpy).toHaveBeenCalled();
    expect(component.openModalRoleId).toBeNull();
  });

  it('should update paginatedRole based on currentPage and itemsPerPage', () => {
    const roles: Role[] = [];
    for (let i = 1; i <= 10; i++) {
      roles.push({ id: i, name: `Role${i}`, status: 'Active', permissions: [] });
    }
    component.filteredRoles = roles;
    component.itemsPerPage = 5;
    component.currentPage = 2;
    (component as unknown as { updatePaginatedRoles: () => void }).updatePaginatedRoles();
    expect(component.paginatedRole.length).toBe(5);
    expect(component.paginatedRole[0].id).toBe(6);
  });

  it('should update visiblePages based on totalPages and currentPage', () => {
    component.totalPages = 7;
    component.currentPage = 4;
    (component as unknown as { updateVisiblePages: () => void }).updateVisiblePages();
    expect(component.visiblePages).toEqual([2, 3, 4, 5, 6]);
  });

  it('should not call goToPage if page is out of range', () => {
    component.totalPages = 3;
    component.currentPage = 1;
    const prevPaginated = [...component.paginatedRole];
    component.goToPage(0);
    expect(component.currentPage).toBe(1);
    expect(component.paginatedRole).toEqual(prevPaginated);
    component.goToPage(4);
    expect(component.currentPage).toBe(1);
    expect(component.paginatedRole).toEqual(prevPaginated);
  });

  it('should handle confirmAction toggle-status branch', () => {
    const role: Role = { id: 1, name: 'Admin', status: 'Active', permissions: [] };
    component.rolePendingAction = { ...role };
    component.confirmationAction = 'toggle-status';
    const updateRoleStatusSpy = jest.spyOn(component, 'updateRoleStatus');
    const fetchRolesSpy = jest.spyOn(component, 'fetchRoles');
    component.confirmAction();
    expect(updateRoleStatusSpy).toHaveBeenCalledWith(1);
    expect(fetchRolesSpy).toHaveBeenCalled();
  });

  it('should handle confirmAction delete', () => {
    const role: Role = { id: 1, name: 'Admin', status: 'Active', permissions: [] };
    component.rolePendingAction = { ...role };
    component.confirmationAction = 'delete';
    const confirmDeleteRoleSpy = jest.spyOn(
      component as unknown as { confirmDeleteRole: () => void },
      'confirmDeleteRole',
    );
    const fetchRolesSpy = jest.spyOn(component, 'fetchRoles');
    component.allRoles = [role];
    component.confirmAction();
    expect(confirmDeleteRoleSpy).toHaveBeenCalledWith(1);
    expect(fetchRolesSpy).toHaveBeenCalled();
    expect(component.allRoles).not.toContain(role);
  });

  it('should cover updateVisiblePages block for endPage - startPage + 1 < maxVisiblePages', () => {
    component.totalPages = 10;
    component.currentPage = 9;
    (component as unknown as { updateVisiblePages: () => void }).updateVisiblePages();
    expect(component.visiblePages).toEqual([6, 7, 8, 9, 10]);
  });
});
