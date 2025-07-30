import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule } from '@angular/forms';
import { AdminService } from '@core/services/admin/admin.service';
import { ToastService } from '@core/services/toast/toast.service';
import { ButtonComponent, LoaderComponent } from '@shared/components';
import { SlideToggleComponent } from '@shared/components/slide-toggle/slide-toggle.component';
import { deidentificationRules } from '@shared/constants/de-identification';
import { toastNotifications } from '@shared/constants/toast';
import { DeidentificationConfig } from '@shared/models/de-identification';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-de-identification-form',
  standalone: true,
  imports: [SlideToggleComponent, ButtonComponent, ReactiveFormsModule, LoaderComponent],
  templateUrl: './de-identification-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeIdentificationFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly adminService = inject(AdminService);
  private readonly toast = inject(ToastService);
  protected readonly deidentificationRules = deidentificationRules;
  protected readonly isPosting = signal(false);
  protected readonly deidForm = this.fb.group({
    patientNamesRemove: this.fb.control(false),
    patientNamesReplace: this.fb.control(false),
    birthDatesShowYear: this.fb.control(false),
    birthDatesMask: this.fb.control(false),
    deathDatesShowYear: this.fb.control(false),
    deathDatesMask: this.fb.control(false),
    ageChangeToRange: this.fb.control(false),
    diagnosesGroup: this.fb.control(false),
    geographicDataGeneralize: this.fb.control(false),
    policyNumberRemove: this.fb.control(false),
    providerRemove: this.fb.control(false),
  });

  ngOnInit(): void {
    this.adminService.getDeIdentificationSettings().subscribe((res) => {
      const config = res.deidentificationConfig;

      this.deidForm.patchValue({
        patientNamesRemove: config.patientNames.removeCompletely,
        patientNamesReplace: config.patientNames.replaceWithGenericIdentifiers,

        birthDatesShowYear: config.datesOfBirth.showOnlyYear,
        birthDatesMask: config.datesOfBirth.maskCompletely,

        deathDatesShowYear: config.deathDates.showOnlyYear,
        deathDatesMask: config.deathDates.maskCompletely,

        ageChangeToRange: config.age.changeToRange,

        diagnosesGroup: config.diagnoses.groupIntoBroaderCategories,

        geographicDataGeneralize: config.geographicData.generalizeToLargerRegions,

        policyNumberRemove: config.insurance.removeCompletely,
        providerRemove: config.provider.removeCompletely,
      });

      this.setupMutualExclusivity();
    });
  }

  private setupMutualExclusivity(): void {
    this.getControl('birthDatesMask').valueChanges.subscribe((val: boolean) => {
      if (val) this.getControl('birthDatesShowYear').setValue(false, { emitEvent: false });
    });

    this.getControl('birthDatesShowYear').valueChanges.subscribe((val: boolean) => {
      if (val) this.getControl('birthDatesMask').setValue(false, { emitEvent: false });
    });

    this.getControl('deathDatesMask').valueChanges.subscribe((val: boolean) => {
      if (val) this.getControl('deathDatesShowYear').setValue(false, { emitEvent: false });
    });

    this.getControl('deathDatesShowYear').valueChanges.subscribe((val: boolean) => {
      if (val) this.getControl('deathDatesMask').setValue(false, { emitEvent: false });
    });
  }

  protected onSubmit(): void {
    if (this.deidForm.invalid || this.deidForm.pristine) return;

    this.isPosting.set(true);

    const { operations, status, messages } = toastNotifications;

    const {
      patientNamesRemove,
      patientNamesReplace,
      birthDatesShowYear,
      birthDatesMask,
      deathDatesShowYear,
      deathDatesMask,
      ageChangeToRange,
      diagnosesGroup,
      geographicDataGeneralize,
      policyNumberRemove,
      providerRemove,
    } = this.deidForm.value;

    const payload: DeidentificationConfig = {
      patientNames: {
        removeCompletely: patientNamesRemove ?? false,
        replaceWithGenericIdentifiers: patientNamesReplace ?? false,
      },
      datesOfBirth: {
        maskCompletely: birthDatesMask ?? false,
        showOnlyYear: birthDatesShowYear ?? false,
      },
      deathDates: {
        maskCompletely: deathDatesMask ?? false,
        showOnlyYear: deathDatesShowYear ?? false,
      },
      age: {
        changeToRange: ageChangeToRange ?? false,
      },
      diagnoses: {
        groupIntoBroaderCategories: diagnosesGroup ?? false,
      },
      geographicData: {
        generalizeToLargerRegions: geographicDataGeneralize ?? false,
      },
      insurance: {
        removeCompletely: policyNumberRemove ?? false,
      },
      provider: {
        removeCompletely: providerRemove ?? false,
      },
    };

    this.adminService
      .updateDeIdentificationSettings({ deidentificationConfig: payload })
      .pipe(finalize(() => this.isPosting.set(false)))
      .subscribe({
        next: () => {
          this.deidForm.markAsPristine();
          this.toast.show(operations.success, status.success, messages.settingsUpdated);
        },
        error: () => this.toast.show(operations.fail, status.error, messages.updateFailed),
      });
  }

  protected getControl(name: string): FormControl {
    return this.deidForm.get(name) as FormControl;
  }

  protected handleReset(): void {
    this.deidForm.reset();
  }
}
