import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UsersTabComponent } from './users-tab.component';
import { ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { User } from '@libs/models/user';

describe('UsersTabComponent', () => {
  let component: UsersTabComponent;
  let fixture: ComponentFixture<UsersTabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, UsersTabComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(UsersTabComponent);
    component = fixture.componentInstance;
    component.paginatedUsers = [
      {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        role: 'Admin',
        department: 'IT',
        contact: '123456',
        status: 'Active',
      },
    ];
    component.filteredUsers = [...component.paginatedUsers];
    component.currentPage = 1;
    component.totalPages = 1;
    component.totalItems = 1;

    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render table when users exist', () => {
    const tableRows = fixture.debugElement.queryAll(By.css('tbody tr'));
    expect(tableRows.length).toBe(1);
    expect(tableRows[0].nativeElement.textContent).toContain('John Doe');
  });

  it('should show "No Data Found" when no users', () => {
    component.filteredUsers = [];
    fixture.detectChanges();

    const noDataText = fixture.debugElement.query(By.css('p.text-typo-primary'));
    expect(noDataText.nativeElement.textContent).toContain('No Data Found');
  });

  it('should open add user modal on button click', () => {
    const button = fixture.debugElement.query(By.css('app-button'));
    button.triggerEventHandler('click', {});
    fixture.detectChanges();

    expect(component.showAddUserModal).toBe(true);
    const modal = fixture.debugElement.query(By.css('.fixed.inset-0'));
    expect(modal).toBeTruthy();
  });

  it('should trigger toggleUserModal with correct ID', () => {
    const user = component.paginatedUsers[0];
    const actionButton = fixture.debugElement.query(By.css('td button'));
    actionButton.triggerEventHandler('click', {
      stopPropagation: () => {
        return;
      },
    });

    fixture.detectChanges();
    expect(component.openModalUserId).toBe(user.id);
  });

  it('should paginate: go to next page', () => {
    component.currentPage = 1;
    component.totalPages = 3;

    component.goToNextPage();
    expect(component.currentPage).toBe(2);
  });

  it('should paginate: go to previous page', () => {
    component.currentPage = 2;
    component.goToPreviousPage();
    expect(component.currentPage).toBe(1);
  });

  it('should handle search term changes', () => {
    component.searchTerm.setValue('john');
    expect(component.searchTerm.value).toBe('john');
  });

  it('should call editUser when edit option clicked', () => {
    const user = component.paginatedUsers[0];
    const spy = jest.spyOn(component, 'editUser');
    component.openModalUserId = user.id;
    fixture.detectChanges();

    const editButton = fixture.debugElement.query(By.css('button.text-left'));
    editButton.triggerEventHandler('click', {
      stopPropagation: () => {
        return;
      },
    });

    expect(spy).toHaveBeenCalledWith(user, expect.anything());
  });

  // Additional tests

  it('should reset form controls', () => {
    component.firstName.setValue('Jane');
    component.lastName.setValue('Smith');
    component.email.setValue('jane@smith.com');
    component.roleControl.setValue('User');
    component.departmentControl.setValue('HR');
    component.resetFormControls();
    expect(component.firstName.value).toBeNull();
    expect(component.lastName.value).toBeNull();
    expect(component.email.value).toBeNull();
    expect(component.roleControl.value).toBeNull();
    expect(component.departmentControl.value).toBeNull();
  });

  it('should select user', () => {
    const user = component.paginatedUsers[0];
    component.selectUser(user);
    expect(component.selectedUser).toBe(user);
  });

  it('should toggle actions modal', () => {
    expect(component.actionsModalOpen).toBe(false);
    component.actionsToggle();
    expect(component.actionsModalOpen).toBe(true);
    component.actionsToggle();
    expect(component.actionsModalOpen).toBe(false);
  });

  it('should not go to invalid page', () => {
    component.totalPages = 2;
    component.currentPage = 1;
    component.goToPage(0);
    expect(component.currentPage).toBe(1);
    component.goToPage(3);
    expect(component.currentPage).toBe(1);
  });

  it('should close edit modal', () => {
    component.showEditModal = true;
    component.confirmationAction = 'delete';
    component.userPendingAction = component.paginatedUsers[0];
    component.closeEditModal();
    expect(component.showEditModal).toBe(false);
    expect(component.confirmationAction).toBeNull();
    expect(component.userPendingAction).toBeNull();
  });

  it('should close confirmation modal', () => {
    component.showConfirmationModal = true;
    component.confirmationAction = 'delete';
    component.userPendingAction = component.paginatedUsers[0];
    component.closeConfirmationModal();
    expect(component.showConfirmationModal).toBe(false);
    expect(component.confirmationAction).toBeNull();
    expect(component.userPendingAction).toBeNull();
  });

  it('should not confirm action when userPendingAction or confirmationAction is null', () => {
    // Test with null userPendingAction
    component.userPendingAction = null;
    component.confirmationAction = 'delete';
    const initialFilteredUsers = [...component.filteredUsers];

    component.confirmAction();

    // Verify that filteredUsers hasn't changed
    expect(component.filteredUsers).toEqual(initialFilteredUsers);

    // Test with null confirmationAction
    component.userPendingAction = component.paginatedUsers[0];
    component.confirmationAction = null;

    component.confirmAction();

    // Verify that filteredUsers still hasn't changed
    expect(component.filteredUsers).toEqual(initialFilteredUsers);
  });

  it('should call saveChages and close modal', () => {
    component.showEditModal = true;
    component.openModalUserId = 1;
    component.saveChages(1);
    expect(component.showEditModal).toBe(false);
    expect(component.openModalUserId).toBeNull();
  });

  it('should create user and reset form controls', () => {
    component.firstName.setValue('Jane');
    component.lastName.setValue('Smith');
    component.email.setValue('jane@smith.com');
    component.roleControl.setValue('User');
    component.departmentControl.setValue('HR');
    component.showAddUserModal = true;
    const spy = jest.spyOn(component, 'resetFormControls');
    component.createUser();
    expect(component.showAddUserModal).toBe(false);
    expect(spy).toHaveBeenCalled();
  });

  it('should call editUser and open edit modal', () => {
    const user = component.paginatedUsers[0];
    const event = new Event('click');
    jest.spyOn(event, 'stopPropagation');
    component.editUser(user, event);
    expect(component.userPendingAction).toBe(user);
    expect(component.showEditModal).toBe(true);
  });

  it('should call toggleUserStatus and open confirmation modal', () => {
    const user = component.paginatedUsers[0];
    const event = new Event('click');
    jest.spyOn(event, 'stopPropagation');
    component.toggleUserStatus(user, event);
    expect(component.userPendingAction).toBe(user);
    expect(component.confirmationAction).toBe('toggle-status');
    expect(component.showConfirmationModal).toBe(true);
  });

  it('should call deleteUser and open confirmation modal', () => {
    const user = component.paginatedUsers[0];
    const event = new Event('click');
    jest.spyOn(event, 'stopPropagation');
    component.deleteUser(user, event);
    expect(component.userPendingAction).toBe(user);
    expect(component.confirmationAction).toBe('delete');
    expect(component.showConfirmationModal).toBe(true);
  });

  it('should return correct startItem and endItem', () => {
    component.currentPage = 2;
    component.itemsPerPage = 5;
    component.totalItems = 12;
    expect(component.startItem).toBe(6);
    expect(component.endItem).toBe(10);
    component.currentPage = 3;
    expect(component.startItem).toBe(11);
    expect(component.endItem).toBe(12);
  });

  it('should handle sort selection and reset', () => {
    const sortId = 'name';
    component.onSortSelected(sortId);
    expect(component.currentSort).toBe(sortId);
    expect(component.currentPage).toBe(1);

    // Test resetting sort
    component.onSortSelected(sortId);
    expect(component.currentSort).toBeNull();
  });

  it('should handle confirmation action for toggle status', () => {
    const user = component.paginatedUsers[0];
    component.userPendingAction = user;
    component.confirmationAction = 'toggle-status';
    component.showEditModal = true;

    component.confirmAction();

    expect(user.status).toBe('Inactive');
    expect(component.showEditModal).toBe(false);
    expect(component.openModalUserId).toBeNull();
  });

  it('should handle confirmation action for delete', () => {
    const user = component.paginatedUsers[0];
    component.userPendingAction = user;
    component.confirmationAction = 'delete';
    component.showEditModal = true;

    component.confirmAction();

    expect(component.filteredUsers).not.toContain(user);
    expect(component.showEditModal).toBe(false);
    expect(component.openModalUserId).toBeNull();
  });

  it('should update visible pages correctly', () => {
    component.totalPages = 10;
    component.currentPage = 5;

    // Test when total pages is less than max visible pages
    component.totalPages = 3;
    component.currentPage = 1;
    component['updateVisiblePages']();
    expect(component.visiblePages).toEqual([1, 2, 3]);

    // Test when current page is near start
    component.totalPages = 10;
    component.currentPage = 2;
    component['updateVisiblePages']();
    expect(component.visiblePages).toEqual([1, 2, 3, 4, 5]);

    // Test when current page is near end
    component.currentPage = 9;
    component['updateVisiblePages']();
    expect(component.visiblePages).toEqual([6, 7, 8, 9, 10]);
  });

  it('should handle pagination edge cases', () => {
    component.totalPages = 3;
    component.currentPage = 1;

    // Test going to previous page when on first page
    component.goToPreviousPage();
    expect(component.currentPage).toBe(1);

    // Test going to next page when on last page
    component.currentPage = 3;
    component.goToNextPage();
    expect(component.currentPage).toBe(3);

    // Test going to invalid page
    component.goToPage(0);
    expect(component.currentPage).toBe(3);
    component.goToPage(4);
    expect(component.currentPage).toBe(3);
  });

  it('should handle action click', () => {
    const user = component.paginatedUsers[0];
    const event = new Event('click');
    const stopPropagationSpy = jest.spyOn(event, 'stopPropagation');
    const consoleSpy = jest.spyOn(console, 'warn');

    component.onActionClick(event, user);

    expect(stopPropagationSpy).toHaveBeenCalled();
    expect(consoleSpy).toHaveBeenCalledWith('Action clicked for user:', user.name);
  });

  it('should handle delete action in confirmAction', () => {
    const mockUser = {
      id: 1,
      name: 'Test User',
      email: 'test@example.com',
      status: 'Active',
    } as User;
    component.userPendingAction = mockUser;
    component.confirmationAction = 'delete';
    component['allUsers'] = [
      mockUser,
      { id: 2, name: 'Another User', email: 'another@example.com', status: 'Active' } as User,
    ];

    component.confirmAction();

    expect(component['allUsers'].length).toBe(1);
    expect(component['allUsers'].find((user) => user.id === mockUser.id)).toBeUndefined();
    expect(component.showEditModal).toBeFalsy();
    expect(component.openModalUserId).toBeNull();
    expect(component.confirmationAction).toBeNull();
    expect(component.userPendingAction).toBeNull();
  });
});
