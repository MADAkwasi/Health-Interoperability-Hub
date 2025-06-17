import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RolesTabComponent } from './roles-tab.component';
import { ChangeDetectorRef } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { InputComponent } from '@shared/components/input/input.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { LucideAngularModule } from 'lucide-angular';
import { AddRoleModalComponent } from './add-role-modal/add-role-modal.component';
import { EditRoleModalComponent } from './edit-role-modal/edit-role-modal.component';
import { Role } from '@shared/models';
import { mockedRoles } from '@shared/constants/user';

describe('RolesTabComponent', () => {
  let component: RolesTabComponent;
  let fixture: ComponentFixture<RolesTabComponent>;
  let cdr: ChangeDetectorRef;

  const mockRole: Partial<Role> = {
    id: 1,
    name: 'Test Role',
    description: 'Test Description',
    status: 'Active',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RolesTabComponent,
        ReactiveFormsModule,
        InputComponent,
        ButtonComponent,
        LucideAngularModule,
        AddRoleModalComponent,
        EditRoleModalComponent,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(RolesTabComponent);
    component = fixture.componentInstance;
    cdr = fixture.componentRef.injector.get(ChangeDetectorRef);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(component.allRoles).toEqual(mockedRoles);
    expect(component.filteredRoles).toEqual(mockedRoles);
    expect(component.currentPage).toBe(1);
    expect(component.itemsPerPage).toBe(8);
    expect(component.showAddRoleModal).toBeFalsy();
    expect(component.showEditModal).toBeFalsy();
    expect(component.showConfirmationModal).toBeFalsy();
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

  it('should handle role creation', () => {
    component.showAddRoleModal = true;
    component.createRole();
    expect(component.showAddRoleModal).toBeFalsy();
  });

  it('should handle role editing', () => {
    const event = new Event('click');
    component.editRole(mockRole as Role, event);
    expect(component.rolePendingAction).toEqual(mockRole);
    expect(component.showEditModal).toBeTruthy();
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
    expect(component.showEditModal).toBeFalsy();
    expect(component.openModalRoleId).toBeNull();
  });

  it('should confirm action for delete', () => {
    component.rolePendingAction = mockRole as Role;
    component.confirmationAction = 'delete';
    component.allRoles = [mockRole as Role];
    component.confirmAction();
    expect(component.allRoles).not.toContain(mockRole);
    expect(component.showEditModal).toBeFalsy();
    expect(component.openModalRoleId).toBeNull();
  });

  it('should close edit modal', () => {
    component.showEditModal = true;
    component.confirmationAction = 'toggle-status';
    component.rolePendingAction = mockRole as Role;
    component.closeEditModal();
    expect(component.showEditModal).toBeFalsy();
    expect(component.confirmationAction).toBeNull();
    expect(component.rolePendingAction).toBeNull();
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

  it('should navigate to page', () => {
    const markForCheckSpy = jest.spyOn(cdr, 'markForCheck');
    // Set up pagination state
    component.totalPages = 3;
    component.totalItems = 24;
    component.itemsPerPage = 8;
    component.allRoles = Array(24).fill(mockRole);
    component.goToPage(2);
    cdr.markForCheck();
    fixture.detectChanges();
    expect(component.currentPage).toBe(2);
    expect(markForCheckSpy).toHaveBeenCalled();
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
    component.searchTerm.setValue('Test');
    fixture.detectChanges();
    expect(component.filteredRoles).toEqual([mockRole]);
  });

  it('should adjust current page when it exceeds total pages', () => {
    component.allRoles = [mockRole as Role];
    component.currentPage = 5;
    component.itemsPerPage = 1;
    component['applyFilters']();
    expect(component.currentPage).toBe(1);
  });
});
