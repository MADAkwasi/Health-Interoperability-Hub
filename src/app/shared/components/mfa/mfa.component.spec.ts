/* eslint-disable @typescript-eslint/no-empty-function */
/* eslint-disable no-empty-function */

import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { MfaPageComponent } from './mfa.component';
import { AuthService } from '@core/services/auth/auth.service';
import { Router } from '@angular/router';
import { ToastService } from '@core/services/toast/toast.service';
import { ReactiveFormsModule } from '@angular/forms';
import { delay, of, throwError } from 'rxjs';
import { ButtonComponent } from '../button/button.component';
import { LoaderComponent } from '../loader/loader.component';
import { CommonModule } from '@angular/common';
import { UserRole } from '@shared/models/userRoles';

describe('MfaPageComponent', () => {
  let component: MfaPageComponent;
  let fixture: ComponentFixture<MfaPageComponent>;
  let authService: jest.Mocked<AuthService>;
  let router: jest.Mocked<Router>;
  let toastService: jest.Mocked<ToastService>;

  beforeEach(async () => {
    const authServiceMock = {
      verifyMfa: jest.fn(),
      getUserRole: jest.fn(),
    };
    const routerMock = {
      navigate: jest.fn(),
    };
    const toastServiceMock = {
      show: jest.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, CommonModule, ButtonComponent, LoaderComponent],
      providers: [
        { provide: AuthService, useValue: authServiceMock },
        { provide: Router, useValue: routerMock },
        { provide: ToastService, useValue: toastServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MfaPageComponent);
    component = fixture.componentInstance;
    authService = TestBed.inject(AuthService) as jest.Mocked<AuthService>;
    router = TestBed.inject(Router) as jest.Mocked<Router>;
    toastService = TestBed.inject(ToastService) as jest.Mocked<ToastService>;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should set data if mfaData exists in localStorage', () => {
      const testData = { userId: '123' };
      const getItemSpy = jest
        .spyOn(Storage.prototype, 'getItem')
        .mockReturnValue(JSON.stringify(testData));
      const removeItemSpy = jest
        .spyOn(Storage.prototype, 'removeItem')
        .mockImplementation(() => {});

      component.ngOnInit();

      expect(component['data']()).toEqual(testData);
      expect(removeItemSpy).toHaveBeenCalledWith('mfaData');

      getItemSpy.mockRestore();
      removeItemSpy.mockRestore();
    });

    it('should not set data if mfaData does not exist in localStorage', () => {
      const getItemSpy = jest.spyOn(Storage.prototype, 'getItem').mockReturnValue(null);

      component.ngOnInit();

      expect(component['data']()).toBeNull();

      getItemSpy.mockRestore();
    });
  });

  describe('showError', () => {
    it('should return true for invalid and touched control', () => {
      const control = component['mfaForm'].controls.code.controls[0];
      control.markAsTouched();
      control.setValue('');

      expect(component['showError'](0)).toBeTruthy();
    });

    it('should return false for valid control', () => {
      const control = component['mfaForm'].controls.code.controls[0];
      control.markAsTouched();
      control.setValue('1');

      expect(component['showError'](0)).toBeFalsy();
    });
  });

  describe('onSubmit', () => {
    beforeEach(() => {
      component['mfaForm'].controls.code.controls.forEach((control) => control.setValue('1'));
      component['data'].set({ userId: '123' });
    });

    it('should not submit if form is invalid', () => {
      component['mfaForm'].controls.code.controls[0].setValue('');
      component['onSubmit']();

      expect(authService.verifyMfa).not.toHaveBeenCalled();
    });

    it('should call authService.verifyMfa with correct parameters', () => {
      authService.verifyMfa.mockReturnValue(of({}));

      component['onSubmit']();

      expect(authService.verifyMfa).toHaveBeenCalledWith({
        userId: '123',
        token: '111111',
      });
    });

    it('should set isLoggingIn to true during submission', fakeAsync(() => {
      authService.verifyMfa.mockReturnValue(of({}).pipe(delay(1)));

      component['onSubmit']();
      expect(component['isLoggingIn']()).toBeTruthy();

      tick(1);
      expect(component['isLoggingIn']()).toBeFalsy();
    }));

    it('should navigate to admin page for admin role', () => {
      authService.verifyMfa.mockReturnValue(of({}));
      authService.getUserRole.mockReturnValue(UserRole.Admin);

      component['onSubmit']();

      expect(router.navigate).toHaveBeenCalledWith([component['endpoints'].admin]);
    });

    it('should navigate to provider page for provider role', () => {
      authService.verifyMfa.mockReturnValue(of({}));
      authService.getUserRole.mockReturnValue(UserRole.Provider);

      component['onSubmit']();

      expect(router.navigate).toHaveBeenCalledWith([component['endpoints'].provider]);
    });

    it('should navigate to patient page for patient role', () => {
      authService.verifyMfa.mockReturnValue(of({}));
      authService.getUserRole.mockReturnValue(UserRole.Patient);

      component['onSubmit']();

      expect(router.navigate).toHaveBeenCalledWith([component['endpoints'].patient]);
    });

    it('should navigate to unauthorized page for unknown role', () => {
      authService.verifyMfa.mockReturnValue(of({}));
      authService.getUserRole.mockReturnValue('unknown');

      component['onSubmit']();

      expect(router.navigate).toHaveBeenCalledWith([component['endpoints'].unauthorized]);
    });

    it('should reset form on successful submission', () => {
      authService.verifyMfa.mockReturnValue(of({}));
      const resetSpy = jest.spyOn(component['mfaForm'], 'reset');

      component['onSubmit']();

      expect(resetSpy).toHaveBeenCalled();
    });

    it('should show error toast on failed submission', () => {
      const error = { error: { message: 'Error message' } };
      authService.verifyMfa.mockReturnValue(throwError(() => error));

      component['onSubmit']();

      expect(toastService.show).toHaveBeenCalledWith('Login failed', 'error', 'Error message');
    });

    it('should set isLoggingIn to false after submission', () => {
      authService.verifyMfa.mockReturnValue(of({}));

      component['onSubmit']();

      expect(component['isLoggingIn']()).toBeFalsy();
    });
  });
});
