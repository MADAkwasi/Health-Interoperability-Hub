import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UsersTabComponent } from './users-tab.component';
import { ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { User } from '@shared/models/user';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { UserService } from '@core/services/user/user.service';
import { RoleService } from '@core/services/roles/roles.service';
import { ToastService } from '@core/services/toast/toast.service';

describe('UsersTabComponent', () => {
  let component: UsersTabComponent;
  let fixture: ComponentFixture<UsersTabComponent>;
  let navigateMock: jest.Mock;
  let userServiceMock: Partial<UserService>;
  let roleServiceMock: Partial<RoleService>;
  let toastServiceMock: Partial<ToastService>;

  beforeEach(async () => {
    navigateMock = jest.fn();

    userServiceMock = {
      getUsers: jest.fn().mockReturnValue(
        of({
          content: [
            {
              id: 1,
              firstName: 'John',
              lastName: 'Doe',
              email: 'john@example.com',
              roles: [{ id: 1, name: 'Admin' }],
              department: 'IT',
              contact: '123456',
              active: true,
            },
            {
              id: 2,
              firstName: 'Jane',
              lastName: 'Smith',
              email: 'jane@example.com',
              roles: [{ id: 2, name: 'User' }],
              department: 'HR',
              contact: '654321',
              active: false,
            },
          ],
          totalPages: 1,
          totalItems: 2,
          message: 'Fetched successfully',
        }),
      ),
      updateUser: jest.fn().mockReturnValue(of({ message: 'User updated' })),
      createUser: jest.fn().mockReturnValue(of({ message: 'User created' })),
      deleteUser: jest.fn().mockReturnValue(of({ message: 'User deleted' })),
    };

    roleServiceMock = {
      getRoles: jest.fn().mockReturnValue(
        of({
          data: [
            { id: 1, name: 'Admin' },
            { id: 2, name: 'User' },
          ],
        }),
      ),
    };

    toastServiceMock = {
      show: jest.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, UsersTabComponent, HttpClientTestingModule],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            queryParamMap: of({
              get: (key: string) => {
                if (key === 'page') return '2';
                return null;
              },
            }),
          },
        },
        {
          provide: Router,
          useValue: {
            navigate: navigateMock,
          },
        },
        { provide: UserService, useValue: userServiceMock },
        { provide: RoleService, useValue: roleServiceMock },
        { provide: ToastService, useValue: toastServiceMock },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(UsersTabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(component.allUsers()).toEqual([
      {
        id: 1,
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        roles: [{ id: 1, name: 'Admin' }],
        department: 'IT',
        contact: '123456',
        active: true,
      },
      {
        id: 2,
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane@example.com',
        roles: [{ id: 2, name: 'User' }],
        department: 'HR',
        contact: '654321',
        active: false,
      },
    ]);
    expect(component.searchTerm.value).toBe('');
    expect(component.currentSort).toBe(true);
    expect(component.openModalUserId).toBeNull();
    expect(component.selectedUser).toBeNull();
    expect(component.actionsModalOpen).toBe(false);
  });

  it('should load users and roles on init', () => {
    component.ngOnInit();
    expect(userServiceMock.getUsers).toHaveBeenCalled();
    expect(roleServiceMock.getRoles).toHaveBeenCalled();

    fixture.detectChanges();
    expect(component.allUsers().length).toBe(2);
    expect(component.allRoles().length).toBe(2);
  });

  it('should render table with users', () => {
    component.ngOnInit();
    fixture.detectChanges();

    const tableRows = fixture.debugElement.queryAll(By.css('tbody tr'));
    expect(tableRows.length).toBe(2);
    expect(tableRows[0].nativeElement.textContent).toContain('John Doe');
    expect(tableRows[1].nativeElement.textContent).toContain('Jane Smith');
  });

  it('should toggle user modal', () => {
    const userId = 1;
    const event = { stopPropagation: jest.fn() } as unknown as Event;

    component.toggleUserModal(userId, event);
    expect(component.openModalUserId).toBe(userId);
    expect(event.stopPropagation).toHaveBeenCalled();

    component.toggleUserModal(userId, event);
    expect(component.openModalUserId).toBeNull();
  });

  it('should handle search term changes', () => {
    const searchValue = 'test';
    component.searchTerm.setValue(searchValue);
    expect(component.searchTerm.value).toBe(searchValue);
    expect(component.currentPage).toBe(1);
  });

  it('should reset form controls', () => {
    component.firstName.setValue('Test');
    component.lastName.setValue('User');
    component.email.setValue('test@example.com');
    component.roleControl.setValue('Admin');
    component.departmentControl.setValue('IT');

    component.resetFormControls();

    expect(component.firstName.value).toBeNull();
    expect(component.lastName.value).toBeNull();
    expect(component.email.value).toBeNull();
    expect(component.roleControl.value).toBeNull();
    expect(component.departmentControl.value).toBeNull();
  });

  it('should select user', () => {
    const user = { id: 1, firstName: 'Test' } as User;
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

  it('should open edit modal with user data', () => {
    const user = {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      roles: [{ id: 1, name: 'Admin' }],
      department: 'IT',
    } as User;
    const event = { stopPropagation: jest.fn() } as unknown as Event;

    component.editUser(user, event);

    expect(component.userPendingAction).toBe(user);
    expect(component.showEditModal).toBe(true);
    expect(event.stopPropagation).toHaveBeenCalled();
  });

  it('should open toggle status confirmation modal', () => {
    const user = { id: 1, active: true } as User;
    const event = { stopPropagation: jest.fn() } as unknown as Event;

    component.toggleUserStatus(user, event);

    expect(component.userPendingAction).toBe(user);
    expect(component.confirmationAction).toBe('toggle-status');
    expect(component.showConfirmationModal).toBe(true);
    expect(event.stopPropagation).toHaveBeenCalled();
  });

  it('should create new user', () => {
    component.showAddUserModal = true;
    component.firstName.setValue('New');
    component.lastName.setValue('User');
    component.email.setValue('new@example.com');
    component.roleControl.setValue('Admin');
    component.departmentControl.setValue('IT');

    component.handleUserSave();

    expect(userServiceMock.createUser).toHaveBeenCalledWith({
      firstName: 'New',
      lastName: 'User',
      email: 'new@example.com',
      roles: ['Admin'],
      department: 'IT',
    });
    expect(toastServiceMock.show).toHaveBeenCalled();
    expect(component.showAddUserModal).toBe(false);
  });

  it('should update existing user', () => {
    const user = {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      roles: [{ id: 1, name: 'Admin' }],
      department: 'IT',
    } as User;

    component.userPendingAction = user;
    component.showEditModal = true;
    component.firstName.setValue('Updated');
    component.lastName.setValue('Name');
    component.email.setValue('updated@example.com');
    component.roleControl.setValue('User');
    component.departmentControl.setValue('HR');

    component.handleUserSave();

    expect(userServiceMock.updateUser).toHaveBeenCalledWith(1, {
      firstName: 'Updated',
      lastName: 'Name',
      email: 'updated@example.com',
      roles: ['User'],
      department: 'HR',
    });
    expect(toastServiceMock.show).toHaveBeenCalled();
    expect(component.showEditModal).toBe(false);
  });

  it('should delete user', () => {
    const user = { id: 1 } as User;
    const event = { stopPropagation: jest.fn() } as unknown as Event;

    component.deleteUser(user, event);

    expect(userServiceMock.deleteUser).toHaveBeenCalledWith(1);
    expect(toastServiceMock.show).toHaveBeenCalled();
    expect(event.stopPropagation).toHaveBeenCalled();
  });

  it('should confirm toggle status action', () => {
    const user = { id: 1, active: true } as User;
    component.userPendingAction = user;
    component.confirmationAction = 'toggle-status';

    component.confirmAction();

    expect(user.active).toBe(false);
    expect(component.showConfirmationModal).toBe(false);
  });

  it('should confirm delete action', () => {
    const user = { id: 1 } as User;
    component.allUsers.set([user, { id: 2 } as User]);
    component.userPendingAction = user;
    component.confirmationAction = 'delete';

    component.confirmAction();

    expect(component.allUsers().length).toBe(1);
    expect(component.allUsers()[0].id).toBe(2);
    expect(component.showConfirmationModal).toBe(false);
  });

  it('should close create/update modal', () => {
    component.showEditModal = true;
    component.userPendingAction = {} as User;
    component.confirmationAction = 'toggle-status';

    component.closeCreateUpdateModal();

    expect(component.showEditModal).toBe(false);
    expect(component.userPendingAction).toBeNull();
    expect(component.confirmationAction).toBeNull();
  });

  it('should close confirmation modal', () => {
    component.showConfirmationModal = true;
    component.userPendingAction = {} as User;
    component.confirmationAction = 'toggle-status';

    component.closeConfirmationModal();

    expect(component.showConfirmationModal).toBe(false);
    expect(component.userPendingAction).toBeNull();
    expect(component.confirmationAction).toBeNull();
  });

  it('should handle sort selection', () => {
    const sortId = 'name';
    component.onSortSelected(sortId);
    expect(component.currentSort).toBe(sortId);
    expect(component.currentPage).toBe(1);

    component.onSortSelected(sortId);
    expect(component.currentSort).toBe(false);
  });

  it('should not confirm action when no pending user or action', () => {
    component.confirmAction();
    expect(component.showConfirmationModal).toBe(false);
  });
});
