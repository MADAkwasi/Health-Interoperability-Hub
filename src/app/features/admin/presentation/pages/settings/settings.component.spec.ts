/* eslint-disable @typescript-eslint/no-explicit-any */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { SettingsPageComponent } from './settings.component';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { AdminService } from '@core/services/admin/admin.service';
import { ToastService } from '@core/services/toast/toast.service';
import { of } from 'rxjs';
import { delay } from 'rxjs/operators';

describe('SettingsPageComponent', () => {
  let component: SettingsPageComponent;
  let fixture: ComponentFixture<SettingsPageComponent>;
  let adminService: jest.Mocked<AdminService>;
  let toastService: jest.Mocked<ToastService>;

  beforeEach(async () => {
    adminService = {
      getAuthenticationPolicies: jest.fn().mockReturnValue(
        of({
          data: {
            passwordExpiryDays: 90,
            lockoutThreshold: 5,
            accountLockoutEnabled: false,
          },
        }).pipe(delay(100)),
      ),
      updateAuthenticationPolicies: jest.fn().mockReturnValue(
        of({
          passwordExpiryDays: 30,
          lockoutThreshold: 3,
          accountLockoutEnabled: true,
        }).pipe(delay(100)),
      ),
      getDeIdentificationSettings: jest.fn().mockReturnValue(
        of({
          deidentificationConfig: {
            patientNames: {
              removeCompletely: false,
              replaceWithGenericIdentifiers: false,
            },
            datesOfBirth: {
              maskCompletely: false,
              showOnlyYear: false,
            },
            deathDates: {
              maskCompletely: false,
              showOnlyYear: false,
            },
            age: {
              changeToRange: false,
            },
            diagnoses: {
              groupIntoBroaderCategories: false,
            },
            geographicData: {
              generalizeToLargerRegions: false,
            },
            insurance: {
              removeCompletely: false,
            },
            provider: {
              removeCompletely: false,
            },
          },
        }).pipe(delay(100)),
      ),
    } as any;

    toastService = {
      show: jest.fn(),
    } as any;

    await TestBed.configureTestingModule({
      imports: [SettingsPageComponent],
      providers: [
        provideHttpClientTesting(),
        { provide: AdminService, useValue: adminService },
        { provide: ToastService, useValue: toastService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SettingsPageComponent);
    component = fixture.componentInstance;
  });

  it('should render the settings page', fakeAsync(() => {
    const getDeIdentificationSettingsSpy = jest.spyOn(adminService, 'getDeIdentificationSettings');
    fixture.detectChanges();
    tick(100);

    expect(component).toBeTruthy();
    expect(getDeIdentificationSettingsSpy).toHaveBeenCalled();
  }));
});
