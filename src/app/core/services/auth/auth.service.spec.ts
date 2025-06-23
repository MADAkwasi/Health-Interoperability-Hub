/* eslint-disable @typescript-eslint/no-explicit-any */

/* eslint-disable no-empty-function */
import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';
import { ApiService } from '../api/api.service';
import { firstValueFrom, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { LoginResponse } from '@shared/models/auth';

describe('AuthService', () => {
  let service: AuthService;
  let apiService: jest.Mocked<ApiService>;
  let localStorageMock: {
    getItem: jest.Mock;
    setItem: jest.Mock;
    removeItem: jest.Mock;
    clear: jest.Mock;
  };

  beforeEach(() => {
    apiService = {
      post: jest.fn(() =>
        of({
          accessToken: 'mock-token',
          roles: [{ name: 'ADMIN' }],
        } as LoginResponse),
      ),
      get: jest.fn(),
      put: jest.fn(),
      delete: jest.fn(),
    } as any;

    localStorageMock = {
      getItem: jest.fn(),
      setItem: jest.fn(),
      removeItem: jest.fn(),
      clear: jest.fn(),
    };

    TestBed.configureTestingModule({
      providers: [
        AuthService,
        { provide: ApiService, useValue: apiService },
        {
          provide: HttpClient,
          useValue: {
            post: jest.fn(() => of({})),
            get: jest.fn(),
            put: jest.fn(),
            delete: jest.fn(),
          },
        },
      ],
    });

    service = TestBed.inject(AuthService);

    Object.defineProperty(window, 'localStorage', {
      value: localStorageMock,
      writable: true,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('should call API post and store tokens', async () => {
      const credentials = { email: 'test@example.com', password: 'password' };

      await firstValueFrom(service.login(credentials));

      // Verify the post was called
      expect(apiService['post']).toHaveBeenCalledTimes(1);
      expect(apiService['post']).toHaveBeenCalledWith('auth/login', credentials);

      // Verify localStorage updates
      expect(localStorageMock.setItem).toHaveBeenCalledWith('accessToken', 'mock-token');
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'user',
        JSON.stringify([{ name: 'ADMIN' }]),
      );
    });
  });

  describe('logout', () => {
    it('should remove access token from localStorage', () => {
      service.logout();
      expect(localStorageMock.removeItem).toHaveBeenCalledWith('accessToken');
    });
  });

  describe('isAuthenticated', () => {
    it('should return true when token exists', () => {
      localStorageMock.getItem.mockReturnValue('test-token');
      expect(service.isAuthenticated()).toBe(true);
    });

    it('should return false when token does not exist', () => {
      localStorageMock.getItem.mockReturnValue(null);
      expect(service.isAuthenticated()).toBe(false);
    });
  });

  describe('getToken', () => {
    it('should return token from localStorage', () => {
      localStorageMock.getItem.mockReturnValue('test-token');
      expect(service.getToken()).toBe('test-token');
    });

    it('should return null when no token exists', () => {
      localStorageMock.getItem.mockReturnValue(null);
      expect(service.getToken()).toBeNull();
    });
  });

  describe('getUserRole', () => {
    it('should return "admin" when ADMIN role exists', () => {
      localStorageMock.getItem.mockImplementation((key: string) => {
        return key === 'user' ? JSON.stringify([{ name: 'ADMIN' }]) : null;
      });
      expect(service.getUserRole()).toBe('admin');
    });

    it('should return first role when ADMIN role does not exist', () => {
      localStorageMock.getItem.mockImplementation((key: string) => {
        return key === 'user' ? JSON.stringify([{ name: 'PROVIDER' }]) : null;
      });
      expect(service.getUserRole()).toBe('PROVIDER');
    });

    it('should return null when no user data exists', () => {
      localStorageMock.getItem.mockReturnValue(null);
      expect(service.getUserRole()).toBeNull();
    });

    it('should return null when user data is empty array', () => {
      localStorageMock.getItem.mockImplementation((key: string) => {
        return key === 'user' ? JSON.stringify([]) : null;
      });
      expect(service.getUserRole()).toBeNull();
    });

    it('should handle malformed JSON gracefully', () => {
      // eslint-disable-next-line @typescript-eslint/no-empty-function
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

      localStorageMock.getItem.mockImplementation((key: string) => {
        return key === 'user' ? 'invalid-json' : null;
      });

      expect(service.getUserRole()).toBeNull();
      expect(consoleSpy).toHaveBeenCalled();

      consoleSpy.mockRestore();
    });
  });
});
