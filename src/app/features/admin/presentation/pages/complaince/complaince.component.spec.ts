/* eslint-disable @typescript-eslint/no-explicit-any */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ComplaincePageComponent } from './complaince.component';
import { AdminService } from '@core/services/admin/admin.service';
import { ToastService } from '@core/services/toast/toast.service';
import { of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { SettingsHeadingComponent } from '@shared/components/settings-heading/settings-heading.component';
import { InputComponent } from '@shared/components';
import { CommonModule } from '@angular/common';

describe('ComplaincePageComponent', () => {
  let component: ComplaincePageComponent;
  let fixture: ComponentFixture<ComplaincePageComponent>;
  let adminService: jest.Mocked<AdminService>;
  let toastService: jest.Mocked<ToastService>;

  const mockSettings = { accessExpirationInMonths: 6 };

  beforeEach(async () => {
    adminService = {
      getComplianceSettings: jest.fn().mockReturnValue(of(mockSettings).pipe(delay(100))),
      updateComplianceSettings: jest.fn().mockReturnValue(of({ accessExpirationInMonths: 12 })),
    } as any;

    toastService = {
      show: jest.fn(),
    } as any;

    await TestBed.configureTestingModule({
      imports: [CommonModule, SettingsHeadingComponent, InputComponent, ComplaincePageComponent],
      providers: [
        { provide: AdminService, useValue: adminService },
        { provide: ToastService, useValue: toastService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ComplaincePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('fetchComplianceSettings', () => {
    it('should fetch and set settings successfully', fakeAsync(() => {
      component['fetchComplianceSettings']();
      expect(component['isFetchingSettings']()).toBe(true);
      expect(adminService.getComplianceSettings).toHaveBeenCalled();

      tick(100);
      fixture.detectChanges();

      expect(component['accessExpiration'].value).toBe(mockSettings.accessExpirationInMonths);
      expect(component['defaultValue']()).toBe(mockSettings.accessExpirationInMonths);
      expect(component['isFetchingSettings']()).toBe(false);
    }));

    it('should handle fetch error', () => {
      adminService.getComplianceSettings.mockReturnValue(throwError(() => new Error('Error')));

      component['fetchComplianceSettings']();
      fixture.detectChanges();

      expect(toastService.show).toHaveBeenCalled();
      expect(component['isFetchingSettings']()).toBe(false);
    });
  });

  describe('handleSettingsUpdate', () => {
    beforeEach(() => {
      component['defaultValue'].set(6);
    });

    it('should update settings with valid new value', () => {
      const setSpy = jest.spyOn(component['isUpdatingSettings'], 'set');
      const newValue = 12;
      component['accessExpiration'].setValue(newValue);

      component['handleSettingsUpdate']();
      expect(setSpy).toHaveBeenCalledWith(true);
      expect(adminService.updateComplianceSettings).toHaveBeenCalledWith(newValue);

      fixture.detectChanges();

      expect(component['accessExpiration'].value).toBe(12);
      expect(setSpy).toHaveBeenCalledWith(false);
    });
  });
});
