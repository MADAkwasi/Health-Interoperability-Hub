import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { UserService } from './user.service';
import { ApiService } from '../api/api.service';
import { Gender, UserProfile, UserResponse } from '@shared/models';

describe('UserService', () => {
  let service: UserService;
  let apiServiceMock: jest.Mocked<ApiService>;

  const mockUserResponse: UserResponse = {
    success: true,
    message: '',
    timestamp: '',
    data: {
      id: '1',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      phoneNumber: '+1234567890',
      dateOfBirth: '11/11/1111',
      bio: '',
      gender: Gender.Male,
      profilePictureUrl: '',
      residentialAddress: 'Nowhere',
      twoFactorEnabled: false,
      twoFactorMethod: 'EMAIL',
      roles: [],
    },
  };

  beforeEach(() => {
    apiServiceMock = {
      get: jest.fn(),
      put: jest.fn(),
    } as unknown as jest.Mocked<ApiService>;

    TestBed.configureTestingModule({
      providers: [UserService, { provide: ApiService, useValue: apiServiceMock }],
    });

    service = TestBed.inject(UserService);
  });

  describe('getUserInfo', () => {
    it('should call API with correct endpoint and return user data', () => {
      apiServiceMock.get.mockReturnValue(of(mockUserResponse));

      service.getUserInfo().subscribe((response) => {
        expect(response).toEqual(mockUserResponse);
      });

      expect(apiServiceMock.get).toHaveBeenCalledWith('auth/users/me/profile');
    });

    it('should handle error when getting user info', () => {
      const error = new Error('Failed');
      apiServiceMock.get.mockReturnValue(throwError(() => error));

      service.getUserInfo().subscribe({
        error: (err) => {
          expect(err).toEqual(error);
        },
      });
    });
  });

  describe('changeUserPassword', () => {
    it('should call API with correct endpoint and payload', () => {
      apiServiceMock.put.mockReturnValue(of(undefined));

      const currentPassword = 'oldPass123';
      const newPassword = 'newPass123';
      const confirmPassword = 'newPass123';

      service.changeUserPassword(currentPassword, newPassword, confirmPassword).subscribe(() => {
        expect(apiServiceMock.put).toHaveBeenCalledWith('auth/users/me/password', {
          currentPassword,
          newPassword,
          confirmPassword,
        });
      });
    });

    it('should handle error when changing password', () => {
      const error = new Error('Failed');
      apiServiceMock.put.mockReturnValue(throwError(() => error));

      service.changeUserPassword('old', 'new', 'new').subscribe({
        error: (err) => {
          expect(err).toEqual(error);
        },
      });
    });
  });

  describe('updateUserInfo', () => {
    it('should call API with correct endpoint and payload', () => {
      apiServiceMock.put.mockReturnValue(of(undefined));

      const userInfo: Omit<UserProfile, 'twoFactorMethod' | 'twoFactorEnabled' | 'roles' | 'id'> = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        phoneNumber: '+1234567890',
        dateOfBirth: '11/11/1111',
        bio: '',
        gender: Gender.Male,
        profilePictureUrl: '',
        residentialAddress: 'Nowhere',
      };

      service.updateUserInfo(userInfo).subscribe(() => {
        expect(apiServiceMock.put).toHaveBeenCalledWith('auth/users/me', userInfo);
      });
    });

    it('should handle error when updating user info', () => {
      const error = new Error('Failed');
      apiServiceMock.put.mockReturnValue(throwError(() => error));

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      service.updateUserInfo({} as any).subscribe({
        error: (err) => {
          expect(err).toEqual(error);
        },
      });
    });
  });

  describe('updateMfa', () => {
    it('should enable MFA with email method', () => {
      apiServiceMock.put.mockReturnValue(of(mockUserResponse));

      service.updateMfa(true, 'EMAIL').subscribe((response) => {
        expect(response).toEqual(mockUserResponse);
        expect(apiServiceMock.put).toHaveBeenCalledWith('auth/users/me/two-factor', {
          enabled: true,
          method: 'EMAIL',
        });
      });
    });

    it('should enable MFA with SMS method', () => {
      apiServiceMock.put.mockReturnValue(of(mockUserResponse));

      service.updateMfa(true, 'SMS').subscribe((response) => {
        expect(response).toEqual(mockUserResponse);
        expect(apiServiceMock.put).toHaveBeenCalledWith('auth/users/me/two-factor', {
          enabled: true,
          method: 'SMS',
        });
      });
    });

    it('should disable MFA', () => {
      apiServiceMock.put.mockReturnValue(of(mockUserResponse));

      service.updateMfa(false, null).subscribe((response) => {
        expect(response).toEqual(mockUserResponse);
        expect(apiServiceMock.put).toHaveBeenCalledWith('auth/users/me/two-factor', {
          enabled: false,
          method: null,
        });
      });
    });

    it('should handle error when updating MFA', () => {
      const error = new Error('Failed');
      apiServiceMock.put.mockReturnValue(throwError(() => error));

      service.updateMfa(true, 'EMAIL').subscribe({
        error: (err) => {
          expect(err).toEqual(error);
        },
      });
    });
  });
});
